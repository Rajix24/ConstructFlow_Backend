import { Role } from "@user/enums/role.enums.js";

export class CreateUserDto {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role?: Role;
}

