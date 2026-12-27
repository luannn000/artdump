import { Module } from '@nestjs/common';
import { CursorsService } from './cursors.service.js';
import { CursorsGateway } from './cursors.gateway.js';

@Module({
  providers: [CursorsGateway, CursorsService],
})
export class CursorsModule {}
