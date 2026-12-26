import { Controller } from '@nestjs/common';
import { CursorsService } from './cursors.service.js';

@Controller()
export class CursorsController {
  constructor(private readonly cursorsService: CursorsService) {}
}
