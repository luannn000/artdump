import { useCallback, useEffect } from "react";
import type { CursorDto } from "../interfaces/cursor";
import type { Socket } from "socket.io-client";

interface UseDocumentEventsProps {
  socket: Socket;
  color: string;
}

function useDocumentEvents({ socket, color }: UseDocumentEventsProps) {
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      const cursor: CursorDto = { color, pos: { x, y } };
      socket.emit("cursor.move", cursor);
    },
    [socket, color],
  );

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);

    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);
}

export default useDocumentEvents;
