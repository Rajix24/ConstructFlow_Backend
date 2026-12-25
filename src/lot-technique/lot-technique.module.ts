import { Module } from '@nestjs/common';
import { LotTechniqueService } from './lot-technique.service.js';
import { LotTechniqueController } from './lot-technique.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { LotTechnique, LotTechniqueSchema } from './entities/lot-technique.entity.js';
import { Chantier, ChantierSchema } from '@chantier/entities/chantier.entity.js';
import { AuthModule } from '@auth/auth.module.js';

@Module({
  imports:[
    AuthModule,
    MongooseModule.forFeature([
      {name:LotTechnique.name, schema:LotTechniqueSchema},
      {name:Chantier.name, schema:ChantierSchema}
  ])],
  controllers: [LotTechniqueController],
  providers: [LotTechniqueService],
  exports:[MongooseModule]
})
export class LotTechniqueModule {}
