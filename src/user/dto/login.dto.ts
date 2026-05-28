import { IsString, Length } from 'class-validator';
import { CONST } from 'src/common/constants';

export class LoginDto {
  @IsString()
  @Length(5, CONST.emailLength)
  email: string;

  @IsString()
  @Length(CONST.passLengthMin, CONST.passLengthMax)
  password: string;
}