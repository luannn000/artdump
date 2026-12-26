import {
  ConnectedSocket,
  MessageBody,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WsResponse,
} from '@nestjs/websockets';
import { RoomsService } from './rooms.service.js';
import { Socket } from 'net';

@WebSocketGateway()
export class RoomsGateway implements OnGatewayDisconnect {
  constructor(private readonly roomsService: RoomsService) {}

  @SubscribeMessage('rooms.enter')
  async enterRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() code: string,
  ): Promise<WsResponse<string>> {
    return this.roomsService.enterRoom(client, code);
  }

  handleDisconnect(client: any, reason?: string) {
    throw new Error('Method not implemented.');
  }
}
