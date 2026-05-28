import { UserEntity } from 'src/user/entities';

export type TUser = Omit<UserEntity, 'passHash' | 'passSalt'>;