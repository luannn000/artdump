import { Injectable } from '@nestjs/common';
import { Socket } from 'socket.io';
import LineDto from './dtos/line.dto.js';
import ClientDataInterface from '../interfaces/client-data.interface.js';

@Injectable()
export class LinesService {
  lineDraw(client: Socket, data: LineDto) {
    client
      .to((client.data as ClientDataInterface).roomCode)
      .emit('line.drawn', { ...data, userId: client.id } as LineDto);
  }
}
