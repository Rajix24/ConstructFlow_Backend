import { Module } from '@nestjs/common';
import { ChantierService } from './chantier.service.js';
import { ChantierController } from '@chantier/chantier.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Chantier, ChantierSchema } from '@chantier/entities/chantier.entity.js';
import { User, UserSchema } from '@user/entities/user.entity.js';
import { AuthModule } from '@auth/auth.module.js';
@Module({
  imports: [
    AuthModule,
    MongooseModule.forFeature([
    {name:Chantier.name, schema: ChantierSchema},
    {name:User.name, schema:UserSchema}
  ]),
],
  controllers: [ChantierController],
  providers: [ChantierService],
})
export class ChantierModule {}
