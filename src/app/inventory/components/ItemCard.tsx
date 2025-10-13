'use client'

import { Button } from '@/components/ui/Button'
import type { Item } from '@/types'

interface ItemCardProps {
  item: Item
  onEdit: () => void
  onAdjust: () => void
  onViewAudit: () => void
  onDelete: () => void
}

export function ItemCard({ item, onEdit, onAdjust, onViewAudit, onDelete }: ItemCardProps) {
  const isLowStock = item.quantity <= item.reorderThreshold && item.reorderThreshold > 0
  const isOutOfStock = item.quantity === 0

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg p-4 border-2 ${isOutOfStock
        ? 'border-red-500'
        : isLowStock
          ? 'border-orange-500'
          : 'border-gray-200 dark:border-gray-700'
      }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
            {item.name}
          </h3>
          <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
            {item.category}
          </span>
        </div>
        {(isLowStock || isOutOfStock) && (
          <span className={`px-2 py-1 text-xs font-medium rounded ${isOutOfStock
              ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
              : 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300'
            }`}>
            {isOutOfStock ? 'Out of Stock' : 'Low Stock'}
          </span>
        )}
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Quantity:</span>
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            {item.quantity} {item.unit}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Reorder At:</span>
          <span className="text-gray-900 dark:text-gray-100">
            {item.reorderThreshold} {item.unit}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Cost Price:</span>
          <span className="text-gray-900 dark:text-gray-100">
            ${item.costPrice.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Total Value:</span>
          <span className="font-semibold text-green-600 dark:text-green-400">
            ${(item.quantity * item.costPrice).toFixed(2)}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={onAdjust} className="flex-1">
          Adjust
        </Button>
        <Button size="sm" variant="secondary" onClick={onEdit}>
          Edit
        </Button>
        <Button size="sm" variant="ghost" onClick={onViewAudit} title="View History">
          📋
        </Button>
        <Button size="sm" variant="danger" onClick={onDelete} title="Delete">
          🗑️
        </Button>
      </div>
    </div>
  )
}
