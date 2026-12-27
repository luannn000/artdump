import { Type } from 'class-transformer';
import {
  IsHexColor,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

class PointDto {
  @IsNumber()
  x: number;

  @IsNumber()
  y: number;
}

class CursorDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsNotEmpty()
  @IsHexColor()
  color: string;

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => PointDto)
  pos: PointDto;
}

export default CursorDto;
