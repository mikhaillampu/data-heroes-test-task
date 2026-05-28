import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { SettingsEntity } from './settings.entity';
import { GlobalDenyPolicyEntity } from './global-deny-policies.entity';
import { NotificationType } from '../enums';

@Entity('notification_type')
export class NotificationTypeEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column({ type: 'varchar', nullable: false })
  @Index({ unique: true })
  title: NotificationType;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => SettingsEntity, (defaults) => defaults.notificationType)
  defaults: SettingsEntity[];

  @OneToMany(() => GlobalDenyPolicyEntity, (policy) => policy.notificationType)
  globals: GlobalDenyPolicyEntity[];
}