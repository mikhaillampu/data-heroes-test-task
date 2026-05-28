import { Module } from '@nestjs/common';
import { AuthController, UserController } from './controllers';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity, UserSettingsEntity } from './entities';
import { UserService, PasswordService, AuthService, PreferencesService } from './services';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { AuthGuard } from 'src/common/guards';
import { APP_GUARD } from '@nestjs/core';
import { GlobalDenyPolicyEntity, SettingsEntity } from 'src/common/entities';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      UserSettingsEntity,
      SettingsEntity,
      GlobalDenyPolicyEntity
    ]),
    JwtModule.registerAsync({
      useFactory: async (config: ConfigService) => ({
        secret: config.get('JWT_SECRET'),
        signOptions: {
          expiresIn: config.get('JWT_EXPIRES')
        },
        global: true
      }),
      inject: [ConfigService]
    }),
  ],
  controllers: [UserController, AuthController],
  providers: [
    UserService,
    PasswordService,
    AuthService,
    PreferencesService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard
    }
  ],
  exports: [UserService, AuthService]
})
export class UserModule { }