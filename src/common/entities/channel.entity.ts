import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { SettingsEntity } from './settings.entity';

/**
 * Мы могли бы использовать для хранения channel ENUM,
 * однако это делает схему менее гибкой.
 * Поэтому храним в отдельной таблице, схема в этом случае
 * при необходимости может быть легко расширена.
 */
@Entity('channel')
export class ChannelEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column({ type: 'varchar', nullable: false })
  @Index({ unique: true })
  title: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => SettingsEntity, (defaults) => defaults.channel)
  defaults: SettingsEntity[];
}