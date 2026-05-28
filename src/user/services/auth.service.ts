import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from '../dto';
import { IJwtToken, IUserPayload } from 'src/common/interfaces';
import { UserService } from './user.service';
import { ERR } from 'src/common/constants';
import { PasswordService } from './password.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
    private readonly passwordService: PasswordService
  ) { }

  public async login(dto: LoginDto): Promise<IJwtToken> {
    const user = await this.userService.findByEmail(dto.email);
    if (!user) {
      throw new NotFoundException(ERR.USER_NOT_FOUND);
    }
    const hash = await this.passwordService.getHash(dto.password, user.passSalt);
    if (hash.passHash !== user.passHash) {
      throw new BadRequestException(ERR.INVALID_CREDENTIALS);
    }
    const payload: IUserPayload = { uuid: user.uuid };
    return {
      accessToken: this.jwtService.sign(payload)
    };
  }
}