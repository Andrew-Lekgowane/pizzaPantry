// Item types
export interface Item {
  _id: string
  name: string
  category: string
  unit: string
  quantity: number
  reorderThreshold: number
  costPrice: number
  createdBy?: string
  updatedBy?: string
  createdAt?: Date
  updatedAt?: Date
}

// Audit log types
export interface AuditLog {
  _id: string
  itemId: string
  itemName: string
  action: 'created' | 'updated' | 'deleted' | 'quantity_added' | 'quantity_removed' | 'viewed'
  userId: string
  userName: string
  previousQuantity?: number
  newQuantity?: number
  delta?: number
  notes?: string
  changes?: Record<string, { from: unknown; to: unknown }>
  timestamp?: Date
  createdAt: Date | string
  updatedAt?: Date | string
}

// Form error types
export type FormErrors = Record<string, string>

// MongoDB query types
export interface ItemQuery {
  name?: { $regex: string; $options: string }
  category?: string
}

export interface SortOptions {
  [key: string]: 1 | -1
}
