import { Module } from '@nestjs/common';
import { ChantierService } from './chantier.service.js';
import { ChantierController } from './chantier.controller.js';

@Module({
  controllers: [ChantierController],
  providers: [ChantierService],
})
export class ChantierModule {}
