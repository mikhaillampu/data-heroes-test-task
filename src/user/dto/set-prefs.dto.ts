import { Type } from 'class-transformer';
import { IsBoolean, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';

export class QuietHoursDTO {
  @IsNumber()
  from: number;

  @IsNumber()
  to: number;
}

export class SetPreferencesDTO {
  @IsOptional()
  @IsString()
  channelTitle: string;

  @IsOptional()
  @IsString()
  notificationType: string;

  @IsOptional()
  @IsBoolean()
  allowed: boolean;

  @IsOptional()
  @Type(() => QuietHoursDTO)
  @ValidateNested()
  quietHours: QuietHoursDTO;
}
