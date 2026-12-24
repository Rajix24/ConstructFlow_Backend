import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UserModule } from './user/user.module.js';
import { AuthModule } from './auth/auth.module.js';
import {ConfigModule, ConfigService} from "@nestjs/config"
import { MongooseModule } from '@nestjs/mongoose';
import { ChantierModule } from './chantier/chantier.module.js';
export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({

  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),

    MongooseModule.forRootAsync({
      imports:[ConfigModule],
      inject: [ConfigService],
      useFactory: (configService:ConfigService)=>({uri: configService.get<string>("MONGO_URL")})
    }),
    UserModule,
    AuthModule,
    ChantierModule
  ],
  
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
