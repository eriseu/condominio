import { ClassifiedType } from '@prisma/client';
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateClassifiedDto {
  @IsString()
  @MinLength(3)
  title!: string;

  @IsString()
  @MinLength(3)
  description!: string;

  @IsEnum(ClassifiedType)
  type!: ClassifiedType;

  @IsOptional()
  @IsNumber()
  price?: number;
}
