import { z } from 'zod'

export const ItemSchema = z.object({
    name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
    category: z.string().min(1, 'Category is required').default('Uncategorized'),
    unit: z.string().min(1, 'Unit is required').default('pcs'),
    quantity: z.number().nonnegative('Quantity must be non-negative').default(0),
    reorderThreshold: z.number().nonnegative('Threshold must be non-negative').default(0),
    costPrice: z.number().nonnegative('Cost must be non-negative').default(0),
})

export const ItemUpdateSchema = ItemSchema.partial()

export const QuantityAdjustmentSchema = z.object({
    delta: z.number().int('Delta must be an integer').refine((val) => val !== 0, {
        message: 'Delta cannot be zero',
    }),
    notes: z.string().max(500, 'Notes too long').optional(),
})

export type ItemInput = z.infer<typeof ItemSchema>
export type ItemUpdate = z.infer<typeof ItemUpdateSchema>
export type QuantityAdjustment = z.infer<typeof QuantityAdjustmentSchema>
