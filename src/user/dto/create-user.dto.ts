import { IsString, IsTimeZone, Length } from 'class-validator';
import { CONST } from 'src/common/constants';

export class CreateUserDto {
  @IsString()
  @Length(2, CONST.usernameLength)
  name: string;

  @IsString()
  @Length(5, CONST.emailLength)
  email: string;

  @IsString()
  @Length(CONST.passLengthMin, CONST.passLengthMax)
  password: string;

  @IsTimeZone()
  timezone: string;
}