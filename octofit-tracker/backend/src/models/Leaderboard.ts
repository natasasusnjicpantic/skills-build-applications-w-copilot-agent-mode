import mongoose, { Document, Schema } from 'mongoose';

export interface ILeaderboard extends Document {
  userId: mongoose.Types.ObjectId;
  teamId?: mongoose.Types.ObjectId;
  totalActivities: number;
  totalDuration: number; // minutes
  totalDistance: number; // kilometers
  totalCalories: number;
  rank: number;
  lastUpdated: Date;
  createdAt: Date;
  updatedAt: Date;
}

const leaderboardSchema = new Schema<ILeaderboard>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    teamId: {
      type: Schema.Types.ObjectId,
      ref: 'Team',
    },
    totalActivities: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalDuration: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalDistance: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalCalories: {
      type: Number,
      default: 0,
      min: 0,
    },
    rank: {
      type: Number,
      default: 1,
      min: 1,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export const Leaderboard = mongoose.model<ILeaderboard>(
  'Leaderboard',
  leaderboardSchema
);
