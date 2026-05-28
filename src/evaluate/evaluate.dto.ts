import { IsDateString, IsString, IsUUID } from 'class-validator';

export class EvaluateDto {
  @IsUUID()
  userUuid: string;

  @IsString()
  notificationType: string;

  @IsString()
  channel: string;

  @IsString()
  region: string;

  @IsDateString()
  datetime: string;
}