import { IsString, IsOptional } from 'class-validator';

export class CreateBoxDto {
  @IsString()
  @IsOptional()
  name?: string;
}
