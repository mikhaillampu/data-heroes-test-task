import { CONST } from '../../common/constants';
import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { UserSettingsEntity } from './user-settings.entity';

@Entity('user')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column({ type: 'varchar', length: CONST.usernameLength, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: CONST.emailLength, nullable: false })
  @Index({ unique: true })
  email: string;

  @Column({ type: 'varchar', length: CONST.passHashLength, nullable: false })
  passHash: string;

  @Column({ type: 'varchar', length: CONST.passSaltLength, nullable: false })
  passSalt: string;

  @Column('varchar')
  timezone: string;

  @Column('int', { nullable: true })
  quietFrom: number;

  @Column('int', { nullable: true })
  quietTo: number;

  @OneToMany(() => UserSettingsEntity, (setting) => setting.user)
  settings: UserSettingsEntity[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}