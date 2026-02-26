import mongoose from 'mongoose';

const EntitySchema = new mongoose.Schema(
  {
    people: [{ type: String }],
    places: [{ type: String }],
    dates: [{ type: String }]
  },
  { _id: false }
);

const MemorySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    topic: { type: String, required: true, index: true },
    title: { type: String, default: '' },
    audioUrl: { type: String, required: true },
    transcript: { type: String, required: true },
    entities: { type: EntitySchema, default: () => ({ people: [], places: [], dates: [] }) },
    relatedMemoryIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Memory' }]
  },
  { timestamps: true }
);

MemorySchema.index({ transcript: 'text', topic: 'text' });

export const Memory = mongoose.model('Memory', MemorySchema);
