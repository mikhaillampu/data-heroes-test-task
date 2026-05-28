import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { UserEntity } from './user.entity';
import { SettingsEntity } from '../../common/entities';

/**
 * Чтобы не дублировать в отдельной таблице значения из settings,
 * считаем, что до каких-либо изменений дефолтных настроек настройками юзера считаются дефолтные.
 * При изменении смотрим в эту таблицу и берем значение отсюда.
 */
@Entity('user_settings')
@Index('user_setting_idx', ['userUuid', 'settingUuid'], { unique: true })
export class UserSettingsEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column('uuid')
  userUuid: string;

  @ManyToOne(() => UserEntity, (user) => user.settings)
  @JoinColumn({ name: 'userUuid', referencedColumnName: 'uuid' })
  user: UserEntity;

  @Column('uuid')
  settingUuid: string;

  @ManyToOne(() => SettingsEntity, (settings) => settings.users)
  @JoinColumn({ name: 'settingUuid', referencedColumnName: 'uuid' })
  setting: SettingsEntity;

  @Column()
  allowed: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}