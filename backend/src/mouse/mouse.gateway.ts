import { OnGatewayDisconnect, WebSocketGateway } from '@nestjs/websockets';
import { MouseService } from './mouse.service.js';

@WebSocketGateway()
export class MouseGateway implements OnGatewayDisconnect {
  constructor(private readonly mouseService: MouseService) {}
  
  handleDisconnect(client: any, reason?: string) {
    throw new Error('Method not implemented.');
  }
}
