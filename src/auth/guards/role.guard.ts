import { ROLE_KEY } from "@auth/decorators/roles.decorators.js";
import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Role } from "@user/enums/role.enums.js";
import { Observable } from "rxjs";

@Injectable()
export class RoleGuard implements CanActivate{
    
    constructor(private reflector: Reflector){}
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {

        const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLE_KEY, [
            context.getHandler(),
            context.getClass()
        ])
        if(!requiredRoles){
            return true
        }

        const hasRequestRole = context.switchToHttp().getRequest()
        const user = hasRequestRole.user
        //FIXME: USER IS NOT EXIST:
        return requiredRoles.some((role)=>user.role === role)

    }
}