import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { EvaluateDto } from './evaluate.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { GlobalDenyPolicyEntity, SettingsEntity } from 'src/common/entities';
import { Repository } from 'typeorm';
import { IEvaluationReulst } from 'src/common/interfaces';
import { UserEntity } from 'src/user/entities';
import { ERR } from 'src/common/constants';
import { NotificationType } from 'src/common/enums';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class EvaluateService {
  constructor(
    @InjectRepository(GlobalDenyPolicyEntity) private readonly denyRepo: Repository<GlobalDenyPolicyEntity>,
    @InjectRepository(UserEntity) private readonly userRepo: Repository<UserEntity>,
    @InjectRepository(SettingsEntity) private readonly settingsRepo: Repository<SettingsEntity>,
    private readonly logger: PinoLogger
  ) { }

  public async evaluate(dto: EvaluateDto): Promise<IEvaluationReulst> {
    const { userUuid, notificationType, channel, region, datetime } = dto;
    const setting = await this.settingsRepo
      .createQueryBuilder('s')
      .innerJoinAndSelect('s.channel', 'c')
      .innerJoinAndSelect('s.notificationType', 'nt')
      .where('c.title = :channel', { channel })
      .andWhere('nt.title = :notificationType', { notificationType })
      .getOne();
    if (!setting) {
      throw new BadRequestException(ERR.CHANNEL_OR_NOTIFICATION_TYPE_NOT_FOUND);
    }

    const result: IEvaluationReulst = {
      decision: 'allow'
    };
    const isDeniedGlobally = await this.denyRepo.findOne({
      where: {
        region,
        notificationTypeUuid: setting.notificationTypeUuid
      }
    });
    if (isDeniedGlobally) {
      result.decision = 'deny';
      result.reason = 'blocked_by_global_policy';
    } else {
      const user = await this.userRepo.findOne({
        where: { uuid: userUuid },
        relations: {
          settings: true
        }
      });

      if (!user) {
        throw new NotFoundException(ERR.USER_NOT_FOUND);
      }

      /**
       * Проверим тихие часы, если это не транзакционное сообщение
       */
      let deniedByQuietHours = false;
      if (setting.notificationType.title !== NotificationType.TRANSACTION) {
        const { quietFrom: from, quietTo: to, timezone } = user;
        if (from !== null && to !== null) {
          const query = `--sql
          SELECT EXTRACT(HOUR FROM ('${datetime}' AT TIME ZONE '${timezone}')::time) AS hour
        `;
          const [{ hour } = {}] = await this.userRepo.query<{ hour: number; }[]>(query);

          if (hour) {
            if (from < to) {
              deniedByQuietHours = hour >= from && hour < to;
            } else {
              deniedByQuietHours = hour >= from || hour < to;
            }
          }
        }
      }
      if (deniedByQuietHours) {
        result.decision = 'deny';
        result.reason = 'blocked_by_quiet_hours';
      } else {
        const userSetting = user.settings?.find(s => s.settingUuid === setting.uuid);
        const allowed = (userSetting?.allowed ?? setting.allowed);
        result.decision = allowed
          ? 'allow'
          : 'deny';
        if (!allowed) {
          result.reason = userSetting
            ? 'blocked_by_user_settings'
            : 'blocked_by_default_settings';
        }
      };
    }
    this.logger.info(`Evaluation result for user ${userUuid}, notificationType ${notificationType}, channel ${channel}, region ${region} at ${datetime}: ${result.decision} (${result.reason})`);
    return result;
  }
}
