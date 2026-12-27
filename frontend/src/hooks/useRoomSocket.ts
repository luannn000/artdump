import { useEffect } from "react";
import type { RoomDto } from "../interfaces/room";
import type { Socket } from "socket.io-client";

interface useRoomSocketProps {
  socket: Socket;
  params: Readonly<Partial<{ code: string }>>;
}

function useRoomSocket({ socket, params }: useRoomSocketProps) {
  useEffect(() => {
    socket.connect();

    socket.emit("room.join", { code: params.code }, (res: RoomDto) => {
      console.log(res);
    });

    socket.on("cursor.moved", (res) => {
      console.log(res);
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

    return () => {
      socket.off("cursor.moved");
      socket.off("cursor.color-changed");
      socket.off("line.drawn");
      socket.off("room.saved");
      socket.off("line.undone");
      socket.disconnect();
    };
  }, []);
}

export default useRoomSocket;
