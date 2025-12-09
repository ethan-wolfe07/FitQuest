import mongoose from 'mongoose';

const questSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a quest name'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    type: {
      type: String,
      enum: ['Strength', 'Cardio', 'Flexibility', 'Endurance', 'Sports'],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
    },
    xpReward: {
      type: Number,
      required: true,
      min: 5,
      max: 500,
    },
    // For predefined workouts (not user-created)
    isTemplate: {
      type: Boolean,
      default: false,
    },
    // For completed quest instances
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ['pending', 'completed'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Quest', questSchema);
