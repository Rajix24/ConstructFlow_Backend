import { Module } from '@nestjs/common';
import { ChantierService } from './chantier.service.js';
import { ChantierController } from './chantier.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Chantier, ChantierSchema } from './entities/chantier.entity.js';

@Module({
  imports: [MongooseModule.forFeature([{name:Chantier.name, schema: ChantierSchema}])],
  controllers: [ChantierController],
  providers: [ChantierService],
})
export class ChantierModule {}
