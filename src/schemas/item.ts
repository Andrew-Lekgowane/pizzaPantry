import { z } from 'zod'

export const ItemSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.string().optional(),
  unit: z.string().optional(),
  quantity: z.number().nonnegative().optional(),
  reorderThreshold: z.number().nonnegative().optional(),
  costPrice: z.number().nonnegative().optional(),
})

export type ItemInput = z.infer<typeof ItemSchema>
