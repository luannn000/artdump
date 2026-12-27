export interface LineDto {
  id?: string;
  userId?: string;
  tool: "pen" | "eraser";
  points: number[];
  color: string;
  width: number;
}
