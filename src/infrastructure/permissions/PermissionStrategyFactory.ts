import { UserRole } from "../../domain/users/entities/User.js"
import { PermissionStrategy } from "./PermissionStrategy.js"
import { AdminPermissionStrategy } from "./AdminPermissionStrategy.js"
import { EditorPermissionStrategy } from "./EditorPermissionStrategy.js"
import { ViewerPermissionStrategy } from "./ViewerPermissionStrategy.js"

export class PermissionStrategyFactory {
  static create(role: UserRole | undefined | null): PermissionStrategy | null {
    if (!role) return null
    
    switch (role) {
      case 'admin':
        return new AdminPermissionStrategy()
      case 'editor':
        return new EditorPermissionStrategy()
      case 'viewer':
        return new ViewerPermissionStrategy()
      default:
        return null
    }
  }
}
