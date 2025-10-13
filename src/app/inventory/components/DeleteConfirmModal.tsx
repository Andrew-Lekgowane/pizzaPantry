'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import type { Item } from '@/types'

interface DeleteConfirmModalProps {
  isOpen: boolean
  item: Item
  onClose: () => void
  onSuccess: () => void
}

export function DeleteConfirmModal({ isOpen, item, onClose, onSuccess }: DeleteConfirmModalProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')

  const handleDelete = async () => {
    setError('')
    setIsDeleting(true)

    try {
      const res = await fetch(`/api/items/${item._id}`, {
        method: 'DELETE',
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete item')
      }

      onSuccess()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'An error occurred'
      setError(message)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete Item" size="sm">
      <div className="space-y-4">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-red-800 dark:text-red-200 font-medium mb-2">
            ⚠️ Are you sure you want to delete this item?
          </p>
          <p className="text-red-700 dark:text-red-300 text-sm">
            This action cannot be undone.
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          <p className="font-semibold text-gray-900 dark:text-gray-100 mb-2">{item.name}</p>
          <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <p>Category: {item.category}</p>
            <p>Quantity: {item.quantity} {item.unit}</p>
            <p>Value: ${(item.quantity * item.costPrice).toFixed(2)}</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <Button
            variant="danger"
            onClick={handleDelete}
            isLoading={isDeleting}
            className="flex-1"
          >
            Delete Item
          </Button>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  )
}
