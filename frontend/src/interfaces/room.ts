import type { LineDto } from "./line";

export interface RoomDto {
  code: string;
  lines: LineDto[];
}
