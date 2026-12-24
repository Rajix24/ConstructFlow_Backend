import { Module } from '@nestjs/common';
import { NonConformiteService } from './non-conformite.service.js';
import { NonConformiteController } from './non-conformite.controller.js';

@Module({
  controllers: [NonConformiteController],
  providers: [NonConformiteService],
})
export class NonConformiteModule {}
