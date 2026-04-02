import { Record, IRecord, RecordType } from "../models/Record";
import { Types } from "mongoose";
import { NotFoundError } from "../utils/errors";

/**
 * Record Service - Handles all financial record business logic
 */
export class RecordService {
  /**
   * Create a new financial record
   */
  async createRecord(data: {
    amount: number;
    type: RecordType;
    category: string;
    date?: Date;
    notes?: string;
    createdBy: string;
  }): Promise<IRecord> {
    const record = await Record.create({
      ...data,
      createdBy: new Types.ObjectId(data.createdBy),
    });

    return record.populate("createdBy", "name email");
  }

  /**
   * Get record by ID
   */
  async getRecordById(recordId: string): Promise<IRecord> {
    const record = await Record.findById(recordId).populate("createdBy", "name email");

    if (!record || record.isDeleted) {
      throw new NotFoundError("Record");
    }

    return record;
  }

  /**
   * Get all records with filtering and pagination
   */
  async getAllRecords(
    createdBy: string,
    filters: {
      startDate?: Date;
      endDate?: Date;
      type?: RecordType;
      category?: string;
      page?: number;
      limit?: number;
    }
  ): Promise<{
    records: IRecord[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const {
      startDate,
      endDate,
      type,
      category,
      page = 1,
      limit = 10,
    } = filters;

    const skip = (page - 1) * limit;
    const query: any = { createdBy: new Types.ObjectId(createdBy), isDeleted: false };

    // Apply filters
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = startDate;
      if (endDate) {
        const endOfDay = new Date(endDate);
        endOfDay.setHours(23, 59, 59, 999);
        query.date.$lte = endOfDay;
      }
    }

    if (type) query.type = type;

    if (category) {
      query.category = new RegExp(category, "i"); // Case-insensitive search
    }

    const [records, total] = await Promise.all([
      Record.find(query)
        .populate("createdBy", "name email")
        .skip(skip)
        .limit(limit)
        .sort({ date: -1 }),
      Record.countDocuments(query),
    ]);

    return {
      records,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  /**
   * Update financial record
   */
  async updateRecord(
    recordId: string,
    createdBy: string,
    data: Partial<{
      amount: number;
      type: RecordType;
      category: string;
      date: Date;
      notes: string;
    }>
  ): Promise<IRecord> {
    // Verify ownership
    const record = await Record.findById(recordId);
    if (!record || record.isDeleted) {
      throw new NotFoundError("Record");
    }

    if (record.createdBy.toString() !== createdBy) {
      throw new Error("Unauthorized");
    }

    const updatedRecord = await Record.findByIdAndUpdate(recordId, data, {
      new: true,
      runValidators: true,
    }).populate("createdBy", "name email");

    if (!updatedRecord) {
      throw new NotFoundError("Record");
    }

    return updatedRecord;
  }

  /**
   * Soft delete financial record
   */
  async deleteRecord(recordId: string, createdBy: string): Promise<void> {
    const record = await Record.findById(recordId);
    if (!record || record.isDeleted) {
      throw new NotFoundError("Record");
    }

    if (record.createdBy.toString() !== createdBy) {
      throw new Error("Unauthorized");
    }

    await Record.updateOne({ _id: recordId }, { isDeleted: true });
  }

  /**
   * Get record statistics
   */
  async getStatistics(userId: string, startDate?: Date, endDate?: Date) {
    const match: any = {
      createdBy: new Types.ObjectId(userId),
      isDeleted: false,
    };

    if (startDate || endDate) {
      match.date = {};
      if (startDate) match.date.$gte = startDate;
      if (endDate) {
        const endOfDay = new Date(endDate);
        endOfDay.setHours(23, 59, 59, 999);
        match.date.$lte = endOfDay;
      }
    }

    const statistics = await Record.aggregate([
      { $match: match },
      {
        $group: {
          _id: null,
          totalIncome: {
            $sum: { $cond: [{ $eq: ["$type", "income"] }, "$amount", 0] },
          },
          totalExpense: {
            $sum: { $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0] },
          },
          transactionCount: { $sum: 1 },
        },
      },
    ]);

    const stats = statistics[0] || {
      totalIncome: 0,
      totalExpense: 0,
      transactionCount: 0,
    };

    return {
      totalIncome: stats.totalIncome,
      totalExpense: stats.totalExpense,
      netBalance: stats.totalIncome - stats.totalExpense,
      transactionCount: stats.transactionCount,
    };
  }

  /**
   * Get category-wise totals
   */
  async getCategoryWiseTotals(userId: string) {
    const categoryTotals = await Record.aggregate([
      {
        $match: {
          createdBy: new Types.ObjectId(userId),
          isDeleted: false,
        },
      },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
          count: { $sum: 1 },
          type: { $first: "$type" },
        },
      },
      { $sort: { total: -1 } },
    ]);

    return categoryTotals;
  }

  /**
   * Get monthly trends
   */
  async getMonthlyTrends(userId: string, months: number = 6) {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - months);

    const trends = await Record.aggregate([
      {
        $match: {
          createdBy: new Types.ObjectId(userId),
          isDeleted: false,
          date: { $gte: sixMonthsAgo },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
            type: "$type",
          },
          total: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { "_id.year": 1, "_id.month": 1 },
      },
    ]);

    return trends;
  }

  /**
   * Get recent transactions
   */
  async getRecentTransactions(userId: string, limit: number = 5): Promise<IRecord[]> {
    return Record.find({ createdBy: new Types.ObjectId(userId), isDeleted: false })
      .populate("createdBy", "name email")
      .sort({ date: -1 })
      .limit(limit);
  }
}

export const recordService = new RecordService();
