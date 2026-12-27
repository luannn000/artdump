import {
  IsArray,
  IsHexColor,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsString,
  Length,
} from 'class-validator';

class LineDto {
  @IsNotEmpty()
  @IsString()
  id: string;

  @IsNotEmpty()
  @IsString()
  userId: string;

  @IsNotEmpty()
  @IsIn(['pen', 'eraser'])
  tool: 'pen' | 'eraser';

  @IsArray()
  @IsNumber({}, { each: true })
  points: number[];

  @IsNotEmpty()
  @IsHexColor()
  color: string;

  @IsNotEmpty()
  @IsNumber()
  @Length(0, 32)
  width: number;
}

export default LineDto;
