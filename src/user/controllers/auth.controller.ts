import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from '../services';
import { LoginDto } from '../dto';
import { IJwtToken } from 'src/common/interfaces';
import { Public } from 'src/common/decorators';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService
  ) { }

  @Public()
  @Post('login')
  login(@Body() dto: LoginDto): Promise<IJwtToken> {
    return this.authService.login(dto);
  }
}