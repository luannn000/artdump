import { Module } from '@nestjs/common';
import { MouseService } from './mouse.service.js';
import { MouseGateway } from './mouse.gateway.js';

@Module({
  providers: [MouseGateway, MouseService],
})
export class MouseModule {}
