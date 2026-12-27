import { Injectable } from '@nestjs/common';
import { Socket } from 'socket.io';
import CursorDto from './dtos/cursor.dto.js';
import ClientDataInterface from '../interfaces/client-data.interface.js';

@Injectable()
export class CursorsService {
  cursorMove(client: Socket, data: CursorDto) {
    client
      .to((client.data as ClientDataInterface).roomCode)
      .volatile.emit('cursor.moved', { ...data, id: client.id } as CursorDto);
  }
}
