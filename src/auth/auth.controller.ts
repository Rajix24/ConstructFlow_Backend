import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/Login.dto.js';
import { SignUpDto } from './dto/SignUp.dto.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService){}


    @Post("login")
    @HttpCode(200)
    login(@Body() loginDto:LoginDto){
        return this.authService.validateUser(loginDto)
    }


    @Post("signUp")
    signUp(@Body() signUpDto: SignUpDto){
        return this.authService.signUp(signUpDto)
    }


}
