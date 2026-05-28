import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserEntity, UserSettingsEntity } from './user/entities';
import { ChannelEntity, GlobalDenyPolicyEntity, NotificationTypeEntity, SettingsEntity } from './common/entities';
import { EvaluateModule } from './evaluate/evaluate.module';
import { LoggerModule } from 'nestjs-pino';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('POSTGRES_HOST'),
        port: Number(config.get('POSTGRES_PORT')),
        username: config.get('POSTGRES_USER'),
        password: config.get('POSTGRES_PASSWORD'),
        database: config.get('POSTGRES_DB'),
        synchronize: false,
        autoLoadEntities: true,
        entities: [
          UserEntity,
          ChannelEntity,
          NotificationTypeEntity,
          SettingsEntity,
          UserSettingsEntity,
          GlobalDenyPolicyEntity
        ],

      }),
      inject: [ConfigService]
    }),
    UserModule,
    EvaluateModule,
    LoggerModule.forRoot()
  ],
})
export class AppModule { }
