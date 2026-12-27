import { useEffect, type Dispatch, type SetStateAction } from "react";
import type { RoomDto } from "../interfaces/room";
import type { Socket } from "socket.io-client";
import type { CursorDto } from "../interfaces/cursor";
import type { LineDto } from "../interfaces/line";

interface useRoomSocketProps {
  socket: Socket;
  params: Readonly<Partial<{ code: string }>>;
  setLines: Dispatch<SetStateAction<LineDto[]>>;
  setCursors: Dispatch<SetStateAction<CursorDto[]>>;
}

function useRoomSocket({
  socket,
  params,
  setLines,
  setCursors,
}: useRoomSocketProps) {
  useEffect(() => {
    socket.connect();

    socket.emit("room.join", { code: params.code }, (res: RoomDto) => {
      console.log();
      setLines(res.lines);
    });

    socket.on("cursor.moved", (res: CursorDto) => {
      setCursors((prev) => {
        const exists = prev.some((cursor) => cursor.id === res.id);

        if (exists) {
          return prev.map((cursor) =>
            cursor.id === res.id ? { ...cursor, ...res } : cursor,
          );
        }

        return [...prev, res];
      });
    });
    socket.on("cursor.color-changed", (res) => {
      console.log(res);
    });
    socket.on("line.drawn", (res) => {
      console.log(res);
    });
    socket.on("room.saved", (res) => {
      console.log(res);
    });
    socket.on("line.undone", (res) => {
      console.log(res);
    });
    socket.on("room.left", (res) => {
      console.log(res);
    });

    return () => {
      socket.off("cursor.moved");
      socket.off("cursor.color-changed");
      socket.off("line.drawn");
      socket.off("room.saved");
      socket.off("line.undone");
      socket.off("room.left");
      socket.disconnect();
    };
  }, []);
}

export default useRoomSocket;
