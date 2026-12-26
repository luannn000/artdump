import { OnGatewayDisconnect, WebSocketGateway } from '@nestjs/websockets';
import { RoomsService } from './rooms.service.js';
import { Socket } from 'socket.io';

@WebSocketGateway()
export class RoomsGateway implements OnGatewayDisconnect {
  constructor(private readonly roomsService: RoomsService) {}
  
  handleDisconnect(client: Socket, reason?: string) {
    throw new Error('Method not implemented.');
  }
}
