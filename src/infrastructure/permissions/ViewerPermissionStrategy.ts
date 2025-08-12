import { Action, PermissionStrategy } from "./PermissionStrategy.js";

export class ViewerPermissionStrategy implements PermissionStrategy {
    can(action: Action): boolean {
      return action === 'read'
    }
}
