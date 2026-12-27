import {
  ConnectedSocket,
  MessageBody,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
} from '@nestjs/websockets';
import { RoomsService } from './rooms.service.js';
import { Socket } from 'socket.io';
import CursorDto from '../cursors/dtos/cursor.dto.js';

@WebSocketGateway({ cors: true })
export class RoomsGateway implements OnGatewayDisconnect {
  constructor(private readonly roomsService: RoomsService) {}

  @SubscribeMessage('room.join')
  async enterRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { code: string; cursor: CursorDto },
  ) {
    return await this.roomsService.enterRoom(client, data);
  }

  @SubscribeMessage('room.leave')
  async leaveRoom(@ConnectedSocket() client: Socket) {
    return await this.roomsService.leaveRoom(client);
  }

  async handleDisconnect(client: Socket, reason?: string) {
    await this.leaveRoom(client);
  }
}
