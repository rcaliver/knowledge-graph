export type Action = 'read' | 'create' | 'update' | 'delete'

export interface PermissionStrategy {
  can(action: Action): boolean
}

export class PermissionContext {
  constructor(private readonly strategy: PermissionStrategy) {}

  can(action: Action): boolean {
    return this.strategy.can(action)
  }
}
