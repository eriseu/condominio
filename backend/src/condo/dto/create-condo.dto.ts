import { IsString, MinLength } from 'class-validator';

export class CreateCondoDto {
  @IsString()
  @MinLength(3)
  name!: string;
}
