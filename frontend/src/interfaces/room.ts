import type { CursorDto } from "./cursor";
import type { LineDto } from "./line";

export interface RoomDto {
  code: string;
  cursors: CursorDto[];
  lines: LineDto[];
}
