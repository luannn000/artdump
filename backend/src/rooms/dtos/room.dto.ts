import { IsArray, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import CursorDto from '../../cursors/dtos/cursor.dto.js';
import LineDto from '../../lines/dtos/line.dto.js';
import { Type } from 'class-transformer';

class RoomDto {
  @IsNotEmpty()
  @IsString()
  code: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CursorDto)
  cursors: CursorDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LineDto)
  lines: LineDto[];
}

export default RoomDto;
