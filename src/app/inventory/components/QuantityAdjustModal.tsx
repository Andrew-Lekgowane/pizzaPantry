'use client'

import { useState, useEffect } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import type { Item } from '@/types'

interface QuantityAdjustModalProps {
  isOpen: boolean
  item: Item
  onClose: () => void
  onSuccess: () => void
}

export function QuantityAdjustModal({ isOpen, item, onClose, onSuccess }: QuantityAdjustModalProps) {
  const [delta, setDelta] = useState<number | string>('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setDelta('')
      setNotes('')
      setError('')
    }
  }, [isOpen])

  const deltaNum = delta === '' ? 0 : Number(delta)
  const newQuantity = item.quantity + deltaNum

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (deltaNum === 0) {
      setError('Delta cannot be zero')
      return
    }

    if (newQuantity < 0) {
      setError('Cannot reduce quantity below zero')
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch(`/api/items/${item._id}/adjust`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ delta: deltaNum, notes }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to adjust quantity')
      }

      onSuccess()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'An error occurred'
      setError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Adjust Quantity" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">{item.name}</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Current: <span className="font-semibold">{item.quantity} {item.unit}</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setDelta(deltaNum - 1)}
            className="text-lg"
          >
            -1
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => setDelta(deltaNum + 1)}
            className="text-lg"
          >
            +1
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => setDelta(deltaNum - 10)}
            className="text-lg"
          >
            -10
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => setDelta(deltaNum + 10)}
            className="text-lg"
          >
            +10
          </Button>
        </div>

        <Input
          label="Custom Adjustment"
          type="number"
          value={delta}
          onChange={(e) => setDelta(e.target.value)}
          placeholder="Enter positive or negative number"
        />

        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-700 dark:text-gray-300">New Quantity:</span>
            <span className={`text-xl font-bold ${newQuantity < 0
                ? 'text-red-600'
                : newQuantity <= item.reorderThreshold
                  ? 'text-orange-600'
                  : 'text-green-600'
              }`}>
              {newQuantity} {item.unit}
            </span>
          </div>
          {deltaNum !== 0 && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {deltaNum > 0 ? `Adding ${deltaNum}` : `Removing ${Math.abs(deltaNum)}`} {item.unit}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Notes (optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            rows={3}
            placeholder="e.g., Received shipment, Used for order #123"
            maxLength={500}
          />
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <Button type="submit" isLoading={isSubmitting} disabled={deltaNum === 0} className="flex-1">
            Confirm Adjustment
          </Button>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  )
}
