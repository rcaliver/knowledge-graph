import { Action, PermissionStrategy } from "./PermissionStrategy.js";

export class AdminPermissionStrategy implements PermissionStrategy {
    can(_action: Action): boolean {
        return true
    }
}
