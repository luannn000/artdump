export interface LineDto {
  userId?: string;
  tool: "pen" | "eraser";
  points: number[];
  color: string;
  width: number;
}
