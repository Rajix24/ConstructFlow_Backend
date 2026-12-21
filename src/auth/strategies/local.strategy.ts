import { AuthService } from "@auth/auth.service.js";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy){
    constructor(private readonly authService:AuthService){
        super({
            usernameField: "email"
        })
    }
    validate(email:string, password:string) {
        const user = this.authService.validateUser({email,password})
        if(!user) throw new UnauthorizedException();
        return user;
    }
}