import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import Line from '../lines/entities/line.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import CursorDto from '../cursors/dtos/cursor.dto.js';
import { Socket } from 'socket.io';
import ClientDataInterface from '../interfaces/client-data.interface.js';
import LineDto from '../lines/dtos/line.dto.js';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Line) private lineRepository: Repository<Line>,
  ) {}

  async enterRoom(client: Socket, data: { code: string; cursor: CursorDto }) {
    await client.join(data.code);
    client.data.roomCode = data.code;

    const lines = await this.lineRepository.find({
      where: { roomCode: data.code },
      order: { createdAt: 'ASC' },
    });

    return { code: data.code, lines };
  }

  async saveRoom(client: Socket, line: LineDto) {
    const roomCode = (client.data as ClientDataInterface).roomCode;
    if (!roomCode) {
      return;
    }

    await this.lineRepository.save(line);

    client.broadcast.emit('room.saved');
  }

  async leaveRoom(client: Socket) {
    const roomCode = (client.data as ClientDataInterface).roomCode;
    if (!roomCode) {
      return;
    }

    await client.leave(roomCode);
    client.to(roomCode).emit('room.left', client.id);
    delete client.data.roomCode;
  }
}
