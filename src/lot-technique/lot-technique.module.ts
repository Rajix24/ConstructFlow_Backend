import { Module } from '@nestjs/common';
import { LotTechniqueService } from './lot-technique.service.js';
import { LotTechniqueController } from './lot-technique.controller.js';

@Module({
  controllers: [LotTechniqueController],
  providers: [LotTechniqueService],
})
export class LotTechniqueModule {}
