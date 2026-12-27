import { Injectable } from '@nestjs/common';
import { Socket } from 'socket.io';
import LineDto from './dtos/line.dto.js';
import ClientDataInterface from '../interfaces/client-data.interface.js';
import { InjectRepository } from '@nestjs/typeorm';
import Line from './entities/line.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class LinesService {
  constructor(
    @InjectRepository(Line) private lineRepository: Repository<Line>,
  ) {}

  async lineDraw(client: Socket, data: LineDto) {
    const line: Line = {
      ...data,
      roomCode: (client.data as ClientDataInterface).roomCode,
      createdAt: new Date(Date.now()),
    };

    client
      .to((client.data as ClientDataInterface).roomCode)
      .emit('line.drawn', { ...data, userId: client.id } as LineDto);

    await this.lineRepository.save(line);
  }

  async lineUndo(client: Socket, data: LineDto) {
    const line: Line = {
      ...data,
      roomCode: (client.data as ClientDataInterface).roomCode,
      createdAt: new Date(Date.now()),
    };

    client
      .to((client.data as ClientDataInterface).roomCode)
      .emit('line.undone', { ...data, userId: client.id } as LineDto);

    await this.lineRepository.remove(line);
  }
}
