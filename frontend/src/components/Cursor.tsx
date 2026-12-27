import { PenTool } from "lucide-react";
import type { CursorDto } from "../interfaces/cursor";

function Cursor({ color, pos }: CursorDto) {
  return (
    <div
      style={{
        position: "absolute",
        left: pos.x,
        top: pos.y,
        pointerEvents: "none",
        zIndex: 9999,
        transition: "left 50ms linear, top 50ms linear",
      }}
    >
      <PenTool color={color} fill={`color-mix(in srgb, ${color}, white 80%`} />
    </div>
  );
}

export default Cursor;
