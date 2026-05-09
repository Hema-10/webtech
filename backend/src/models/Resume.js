import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: true
    },
    filepath: {
      type: String,
      required: true
    },
    originalName: {
      type: String,
      required: true
    },
    fileSize: {
      type: Number,
      required: true
    },
    analysis: {
      summary: String,
      skills: [String],
      experience: [String],
      education: [String],
      strengths: [String],
      improvements: [String],
      score: Number,
      recommendations: [String]
    },
    status: {
      type: String,
      enum: ['pending', 'analyzing', 'completed', 'failed'],
      default: 'pending'
    },
    error: String
  },
  {
    timestamps: true
  }
);

export default mongoose.model('Resume', resumeSchema);
