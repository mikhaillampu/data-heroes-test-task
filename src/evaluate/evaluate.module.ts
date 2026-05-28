import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GlobalDenyPolicyEntity, SettingsEntity } from 'src/common/entities';
import { UserEntity } from 'src/user/entities';
import { EvaluateController } from './evaluate.controller';
import { EvaluateService } from './evaluate.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      SettingsEntity,
      GlobalDenyPolicyEntity
    ])
  ],
  controllers: [EvaluateController],
  providers: [EvaluateService]
})
export class EvaluateModule { }