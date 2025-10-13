import mongoose from 'mongoose'

const ItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, default: 'uncategorized' },
    unit: { type: String, default: 'pcs' },
    quantity: { type: Number, default: 0 },
    reorderThreshold: { type: Number, default: 0 },
    costPrice: { type: Number, default: 0 },
    createdBy: { type: String, required: true },
  },
  { timestamps: true }
)

export default mongoose.models.Item || mongoose.model('Item', ItemSchema)
