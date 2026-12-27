import {
  useCallback,
  useEffect,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { CursorDto } from "../interfaces/cursor";
import type { Socket } from "socket.io-client";
import type { LineDto } from "../interfaces/line";

interface UseDocumentEventsProps {
  socket: Socket;
  color: string;
  setLines: Dispatch<SetStateAction<LineDto[]>>;
}

function useDocumentEvents({
  socket,
  color,
  setLines,
}: UseDocumentEventsProps) {
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      const cursor: CursorDto = { color, pos: { x, y } };
      socket.emit("cursor.move", cursor);
    },
    [socket, color],
  );

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      setLines((prev) => {
        const lastIndex = prev.findLastIndex(
          (line) => line.userId === socket.id,
        );
        if (lastIndex === -1) return prev;

        const lineToRemove = prev[lastIndex];
        socket.emit("line.undo", lineToRemove);

        return prev.filter((_, i) => i !== lastIndex);
      });
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleMouseMove, handleKeyDown]);
}

export default useDocumentEvents;
