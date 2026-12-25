import { Module } from '@nestjs/common';
import { RapportJournalierService } from './rapport-journalier.service.js';
import { RapportJournalierController } from './rapport-journalier.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { RapportJournalier, RapportSchema } from './entities/rapport-journalier.entity.js';
import { User, UserSchema } from '@user/entities/user.entity.js';
import { Chantier, ChantierSchema } from '@chantier/entities/chantier.entity.js';
import { AuthModule } from '@auth/auth.module.js';
import { ChantierModule } from '@chantier/chantier.module.js';

@Module({
  imports: [
    AuthModule,
    ChantierModule,
      MongooseModule.forFeature([
      {name: RapportJournalier.name , schema:RapportSchema},
      {name: User.name, schema:UserSchema},
      {name: Chantier.name,schema: ChantierSchema}
  ])],
  controllers: [RapportJournalierController],
  providers: [RapportJournalierService],
})
export class RapportJournalierModule {}
