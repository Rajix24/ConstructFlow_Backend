import { SetMetadata } from "@nestjs/common";
import { Role } from "@user/enums/role.enums.js";

export const ROLE_KEY = "roles";
export const Roles = (...roles:[Role, ...Role[]])=>SetMetadata(ROLE_KEY, roles)