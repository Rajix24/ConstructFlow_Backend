import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthController } from './auth/auth.controller.js';
import { AuthService } from './auth/auth.service.js';
import { UserModule } from './user/user.module.js';
import { AuthModule } from './auth/auth.module.js';
import {ConfigModule, ConfigService} from "@nestjs/config"
import { MongooseModule } from '@nestjs/mongoose';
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
    AuthModule
  ],
  
  controllers: [AppController, AuthController],
  providers: [AppService, AuthService],
})
export class AppModule {}
