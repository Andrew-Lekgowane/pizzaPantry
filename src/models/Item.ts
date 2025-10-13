import mongoose from 'mongoose'

const ItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, default: 'Uncategorized' },
    unit: { type: String, default: 'pcs' },
    quantity: { type: Number, default: 0, min: 0 },
    reorderThreshold: { type: Number, default: 0, min: 0 },
    costPrice: { type: Number, default: 0, min: 0 },
    createdBy: { type: String, required: true },
    updatedBy: { type: String },
  },
  { timestamps: true }
)

ItemSchema.index({ name: 1 })
ItemSchema.index({ category: 1 })
ItemSchema.index({ createdBy: 1 })

export default mongoose.models.Item || mongoose.model('Item', ItemSchema)
