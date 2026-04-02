import { Schema, model, Document, Types } from "mongoose";

export type RecordType = "income" | "expense";

export interface IRecord extends Document {
  _id: string;
  amount: number;
  type: RecordType;
  category: string;
  date: Date;
  notes?: string;
  createdBy: Types.ObjectId;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const recordSchema = new Schema<IRecord>(
  {
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0.01, "Amount must be greater than 0"],
    },
    type: {
      type: String,
      enum: {
        values: ["income", "expense"],
        message: "Type must be income or expense",
      },
      required: [true, "Type is required"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      minlength: [2, "Category must be at least 2 characters"],
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
      default: new Date(),
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, "Notes cannot exceed 500 characters"],
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "CreatedBy is required"],
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { versionKey: false },
  }
);

// Indexes for better query performance
recordSchema.index({ createdBy: 1 });
recordSchema.index({ date: -1 });
recordSchema.index({ type: 1 });
recordSchema.index({ category: 1 });
recordSchema.index({ isDeleted: 1 });
recordSchema.index({ createdBy: 1, date: -1 });

export const Record = model<IRecord>("Record", recordSchema);
