import { WebSocketGateway } from '@nestjs/websockets';
import { LinesService } from './lines.service.js';

@WebSocketGateway()
export class LinesGateway {
  constructor(private readonly linesService: LinesService) {}
}
