import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';
import { UserController } from './user.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { User, userSchema } from './entities/user.entity.js';

@Module({
  imports: [MongooseModule.forFeature([{name:User.name, schema:userSchema}])],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
