import { Action, PermissionStrategy } from "./PermissionStrategy.js";

export class EditorPermissionStrategy implements PermissionStrategy {
    can(action: Action): boolean {
      return action === 'read' || action === 'create' || action === 'update'
    }
}
