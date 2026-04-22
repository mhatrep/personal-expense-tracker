import mongoose, { Schema, Document, Model, Types } from "mongoose";

interface ICategoryBreakdown {
  categoryId: Types.ObjectId;
  totalCents: number;
  count: number;
}

export interface IMonthlySummary extends Document {
  userId: Types.ObjectId;
  year: number;
  month: number;
  totalCents: number;
  expenseCount: number;
  categoryBreakdown: ICategoryBreakdown[];
  updatedAt: Date;
}

const CategoryBreakdownSchema = new Schema<ICategoryBreakdown>(
  {
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    totalCents: { type: Number, required: true },
    count: { type: Number, required: true },
  },
  { _id: false }
);

const MonthlySummarySchema = new Schema<IMonthlySummary>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    year: { type: Number, required: true },
    month: { type: Number, required: true, min: 1, max: 12 },
    totalCents: { type: Number, required: true, default: 0 },
    expenseCount: { type: Number, required: true, default: 0 },
    categoryBreakdown: { type: [CategoryBreakdownSchema], default: [] },
  },
  { timestamps: { createdAt: false, updatedAt: true } }
);

MonthlySummarySchema.index({ userId: 1, year: 1, month: 1 }, { unique: true });

const MonthlySummary: Model<IMonthlySummary> =
  mongoose.models.MonthlySummary ??
  mongoose.model<IMonthlySummary>("MonthlySummary", MonthlySummarySchema);

export default MonthlySummary;
