import { Module } from '@nestjs/common';
import { CursorsService } from './cursors.service.js';
import { CursorsController } from './cursors.controller.js';

@Module({
  controllers: [CursorsController],
  providers: [CursorsService],
})
export class CursorsModule {}
