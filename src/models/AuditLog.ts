import mongoose from 'mongoose'

const AuditLogSchema = new mongoose.Schema(
  {
    itemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
    itemName: { type: String, required: true },
    action: { 
      type: String, 
      enum: ['created', 'updated', 'quantity_added', 'quantity_removed', 'deleted'],
      required: true 
    },
    userId: { type: String, required: true },
    userName: { type: String },
    previousQuantity: { type: Number },
    newQuantity: { type: Number },
    delta: { type: Number },
    changes: { type: mongoose.Schema.Types.Mixed },
    notes: { type: String },
  },
  { timestamps: true }
)

AuditLogSchema.index({ itemId: 1, createdAt: -1 })
AuditLogSchema.index({ userId: 1, createdAt: -1 })

export default mongoose.models.AuditLog || mongoose.model('AuditLog', AuditLogSchema)
