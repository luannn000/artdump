import { Module } from '@nestjs/common';
import { LinesService } from './lines.service.js';
import { LinesGateway } from './lines.gateway.js';

@Module({
  providers: [LinesGateway, LinesService],
})
export class LinesModule {}
