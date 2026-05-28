import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity, UserSettingsEntity } from '../entities';
import { Repository } from 'typeorm';
import { ChannelEntity, NotificationTypeEntity, SettingsEntity } from 'src/common/entities';
import { SetPreferencesDTO } from '../dto';
import { ERR } from 'src/common/constants';
import { IPreferences } from 'src/common/interfaces';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class PreferencesService {
  constructor(
    @InjectRepository(UserSettingsEntity) private readonly userSettingsRepo: Repository<UserSettingsEntity>,
    @InjectRepository(SettingsEntity) private readonly settingsRepo: Repository<SettingsEntity>,
    @InjectRepository(UserEntity) private readonly userRepo: Repository<UserEntity>,
    private readonly logger: PinoLogger
  ) { }

  public async getPreferences(uuid: string): Promise<IPreferences[]> {
    const user = await this.userRepo.findOneBy({ uuid });
    if (!user) {
      throw new NotFoundException(ERR.USER_NOT_FOUND);
    }
    const settings = await this.settingsRepo.find({
      relations: {
        channel: true,
        notificationType: true
      }
    });
    const userSettings = await this.userSettingsRepo.find({ where: { userUuid: uuid } });
    /**
     * Заменим дефолтные настройки на пользовательские, если они есть. Если в пользовательских настройках нет записей, то оставляем дефолтную.
     */
    for (const setting of settings) {
      const userSetting = userSettings.find((s) => s.settingUuid === setting.uuid);
      if (userSetting) {
        setting.allowed = userSetting.allowed;
      }
    }
    return this.mapToPreferences(settings);
  }

  public async setPreferences(uuid: string, prefs: SetPreferencesDTO): Promise<boolean> {
    /**
     * Должны быть указаны либо quietHours, либо наименование канала и признак allowed
     */
    if (Object.keys(prefs || {}).length === 0) {
      throw new BadRequestException(ERR.PREFS_INVALID);
    }
    const { channelTitle, allowed, quietHours, notificationType } = prefs;
    /**
     * Если указано наименование канала, поле allowed обязательно
     */
    if (channelTitle && (allowed === undefined || !notificationType)) {
      throw new BadRequestException(ERR.PREFS_INVALID);
    }

    const user = await this.userRepo.findOneBy({ uuid });
    if (!user) {
      throw new BadRequestException(ERR.USER_NOT_FOUND);
    }
    this.logger.info(`Setting preferences for user ${uuid}: ${JSON.stringify(prefs)}`);
    if (quietHours) {
      user.quietFrom = quietHours.from;
      user.quietTo = quietHours.to;
      await this.userRepo.save(user);
    }

    if (channelTitle) {
      await this.settingsRepo.manager.transaction(async (manager) => {
        const setting = await manager
          .getRepository(SettingsEntity)
          .createQueryBuilder('s')
          .select('s.uuid')
          .innerJoin(ChannelEntity, 'c', 's.channelUuid = c.uuid')
          .innerJoin(NotificationTypeEntity, 'nt', 's.notificationTypeUuid = nt.uuid')
          .where('c.title = :channelTitle', { channelTitle })
          .andWhere('nt.title = :notificationType', { notificationType })
          .getOne();
        if (!setting) {
          throw new BadRequestException(ERR.CHANNEL_OR_NOTIFICATION_TYPE_NOT_FOUND);
        }
        await this.userSettingsRepo.upsert(
          { userUuid: uuid, settingUuid: setting.uuid, allowed },
          ['userUuid', 'settingUuid']
        );
      });
    }
    return true;
  }

  mapToPreferences(settings: SettingsEntity[]): IPreferences[] {
    return settings.map((s) => ({
      uuid: s.uuid,
      createdAt: s.createdAt.toISOString(),
      updatedAt: s.updatedAt.toISOString(),
      channel: s.channel.title,
      notificationType: s.notificationType.title,
      allowed: s.allowed
    }));
  }
}