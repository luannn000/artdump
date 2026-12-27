import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
} from '@nestjs/websockets';
import { LinesService } from './lines.service.js';
import { Socket } from 'socket.io';
import LineDto from './dtos/line.dto.js';

@WebSocketGateway({ cors: true })
export class LinesGateway {
  constructor(private readonly linesService: LinesService) {}

  @SubscribeMessage('line.draw')
  async lineDraw(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: LineDto,
  ) {
    return await this.linesService.lineDraw(client, data);
  }

  @SubscribeMessage('line.undo')
  async lineUndo(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: LineDto,
  ) {
    return await this.linesService.lineUndo(client, data);
  }
}
