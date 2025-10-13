'use client'

import { useState, useEffect } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { ItemSchema } from '@/schemas/item'
import type { Item, FormErrors } from '@/types'

interface ItemFormProps {
  isOpen: boolean
  item?: Item
  onClose: () => void
  onSuccess: () => void
}

export function ItemForm({ isOpen, item, onClose, onSuccess }: ItemFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Uncategorized',
    unit: 'pcs',
    quantity: '' as string | number,
    reorderThreshold: '' as string | number,
    costPrice: '' as string | number,
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        category: item.category,
        unit: item.unit,
        quantity: item.quantity,
        reorderThreshold: item.reorderThreshold,
        costPrice: item.costPrice,
      })
    } else {
      setFormData({
        name: '',
        category: 'Uncategorized',
        unit: 'pcs',
        quantity: '',
        reorderThreshold: '',
        costPrice: '',
      })
    }
  }, [item, isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setIsSubmitting(true)

    try {
      // Prepare data for validation
      const dataToValidate = {
        name: formData.name.trim(),
        category: formData.category.trim(),
        unit: formData.unit,
        quantity: formData.quantity === '' ? 0 : Number(formData.quantity),
        reorderThreshold: formData.reorderThreshold === '' ? 0 : Number(formData.reorderThreshold),
        costPrice: formData.costPrice === '' ? 0 : Number(formData.costPrice),
      }

      // Client-side validation
      const validationResult = ItemSchema.safeParse(dataToValidate)
      
      if (!validationResult.success) {
        const errorMap: FormErrors = {}
        validationResult.error.issues.forEach((issue) => {
          if (issue.path[0]) {
            errorMap[String(issue.path[0])] = issue.message
          }
        })
        setErrors(errorMap)
        setIsSubmitting(false)
        return
      }

      const url = item ? `/api/items/${item._id}` : '/api/items'
      const method = item ? 'PATCH' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validationResult.data),
      })

      const data = await res.json()

      if (!res.ok) {
        if (data.error && Array.isArray(data.error)) {
          const errorMap: FormErrors = {}
          data.error.forEach((err: { path?: string[]; message: string }) => {
            if (err.path && err.path[0]) {
              errorMap[err.path[0]] = err.message
            }
          })
          setErrors(errorMap)
        } else {
          throw new Error(data.error || 'Failed to save item')
        }
        return
      }

      onSuccess()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'An error occurred'
      alert(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={item ? 'Edit Item' : 'Add New Item'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Item Name *"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          error={errors.name}
          placeholder="e.g., Mozzarella Cheese"
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Category *
            </label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              placeholder="e.g., Dairy"
              required
            />
            {errors.category && (
              <p className="mt-1 text-sm text-red-600">{errors.category}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Unit *
            </label>
            <select
              value={formData.unit}
              onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              required
            >
              <option value="pcs">Pieces</option>
              <option value="kg">Kilograms</option>
              <option value="g">Grams</option>
              <option value="L">Liters</option>
              <option value="mL">Milliliters</option>
              <option value="lbs">Pounds</option>
              <option value="oz">Ounces</option>
              <option value="boxes">Boxes</option>
              <option value="bags">Bags</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Input
            label="Quantity"
            type="number"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            error={errors.quantity}
            min="0"
            step="0.01"
          />

          <Input
            label="Reorder At"
            type="number"
            value={formData.reorderThreshold}
            onChange={(e) => setFormData({ ...formData, reorderThreshold: e.target.value })}
            error={errors.reorderThreshold}
            min="0"
            step="0.01"
          />

          <Input
            label="Cost Price ($)"
            type="number"
            value={formData.costPrice}
            onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
            error={errors.costPrice}
            min="0"
            step="0.01"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" isLoading={isSubmitting} className="flex-1">
            {item ? 'Update Item' : 'Add Item'}
          </Button>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  )
}
