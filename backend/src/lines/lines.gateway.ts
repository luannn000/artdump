import { WebSocketGateway } from '@nestjs/websockets';
import { LinesService } from './lines.service.js';

@WebSocketGateway({ cors: true })
export class LinesGateway {
  constructor(private readonly linesService: LinesService) {}
}
