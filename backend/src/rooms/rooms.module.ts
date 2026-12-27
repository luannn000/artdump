import { Module } from '@nestjs/common';
import { RoomsService } from './rooms.service.js';
import { RoomsGateway } from './rooms.gateway.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import Line from '../lines/entities/line.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Line])],
  providers: [RoomsGateway, RoomsService],
})
export class RoomsModule {}
