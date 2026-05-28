import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dto';
import { ERR } from 'src/common/constants';
import { PasswordService } from './password.service';
import { TUser } from 'src/common/interfaces';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity) private readonly userRepo: Repository<UserEntity>,
    private passwordService: PasswordService
  ) { }

  public async createUser(input: CreateUserDto): Promise<TUser> {
    const existingUser = await this.userRepo.findOne({ where: { email: input.email } });
    if (existingUser) {
      throw new BadRequestException(ERR.USER_EXISTS);
    }
    const { password, ...rest } = input;
    const hash = await this.passwordService.getHash(password);
    const user = this.userRepo.create({ ...rest, ...hash });
    await this.userRepo.save(user);
    const { passHash, passSalt, ...result } = user;
    return result;
  }

  public async findByEmail(email: string): Promise<UserEntity | null> {
    return await this.userRepo.findOne({ where: { email } });
  }
}