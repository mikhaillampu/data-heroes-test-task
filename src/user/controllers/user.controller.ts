import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PreferencesService, UserService } from '../services';
import { CreateUserDto, SetPreferencesDTO } from '../dto';
import { IPreferences, TUser } from 'src/common/interfaces';
import { Public } from 'src/common/decorators';
import { SettingsEntity } from 'src/common/entities';

@Controller('users')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly prefsService: PreferencesService
  ) { }

  @Public()
  @Post('register')
  register(
    @Body() dto: CreateUserDto
  ): Promise<TUser> {
    return this.userService.createUser(dto);
  }

  @Get(':uuid/preferences')
  getPreferences(
    @Param('uuid') uuid: string
  ): Promise<IPreferences[]> {
    return this.prefsService.getPreferences(uuid);
  }

  @Post(':uuid/preferences')
  setPreferences(
    @Param('uuid') uuid: string,
    @Body() prefs: SetPreferencesDTO
  ): Promise<boolean> {
    return this.prefsService.setPreferences(uuid, prefs);
  }
}