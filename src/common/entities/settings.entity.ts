import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { ChannelEntity } from './channel.entity';
import { NotificationTypeEntity } from './notification-type.entity';
import { UserSettingsEntity } from '../../user/entities';

@Entity('settings')
export class SettingsEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column('uuid')
  channelUuid: string;

  @ManyToOne(() => ChannelEntity, (channel) => channel.defaults)
  @JoinColumn({ name: 'channelUuid', referencedColumnName: 'uuid' })
  channel: ChannelEntity;

  @Column('uuid')
  notificationTypeUuid: string;

  @ManyToOne(() => NotificationTypeEntity, (type) => type.defaults)
  @JoinColumn({ name: 'notificationTypeUuid', referencedColumnName: 'uuid' })
  notificationType: NotificationTypeEntity;

  @OneToMany(() => UserSettingsEntity, (userSetting) => userSetting.setting)
  users: UserSettingsEntity[];

  @Column()
  allowed: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}