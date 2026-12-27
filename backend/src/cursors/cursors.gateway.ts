import { CursorsService } from './cursors.service.js';
import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';
import CursorDto from './dtos/cursor.dto.js';

@WebSocketGateway({ cors: true })
export class CursorsGateway {
  constructor(private readonly cursorsService: CursorsService) {}

  @SubscribeMessage('cursor.move')
  cursorMove(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: CursorDto,
  ) {
    return this.cursorsService.cursorMove(client, data);
  }
}
