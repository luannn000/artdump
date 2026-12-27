import { Module } from '@nestjs/common';
import { LinesService } from './lines.service.js';
import { LinesGateway } from './lines.gateway.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import Line from './entities/line.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Line])],
  providers: [LinesGateway, LinesService],
})
export class LinesModule {}
