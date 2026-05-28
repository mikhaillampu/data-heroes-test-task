import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { NotificationTypeEntity } from './notification-type.entity';

@Entity('global_deny_policy')
@Index('notification_type_region_idx', ['notificationType', 'region'], { unique: true })
export class GlobalDenyPolicyEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column('uuid')
  notificationTypeUuid: string;

  @ManyToOne(() => NotificationTypeEntity, (type) => type.globals)
  @JoinColumn({ name: 'notificationTypeUuid', 'referencedColumnName': 'uuid' })
  notificationType: NotificationTypeEntity;

  @Column()
  region: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}