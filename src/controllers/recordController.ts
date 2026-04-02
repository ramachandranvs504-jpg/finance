import { Request, Response, NextFunction } from "express";
import { recordService } from "../services/recordService";
import { successResponse, errorResponse } from "../utils/response";
import {
  createRecordSchema,
  updateRecordSchema,
  recordFilterSchema,
} from "../validators/recordValidator";

// Extend Express Request to include user from JWT middleware
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        role: string;
      };
    }
  }
}

/**
 * Record Controller - Handles HTTP requests for financial records
 */
export class RecordController {
  /**
   * Create a new financial record
   * POST /api/records
   */
  async createRecord(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate request body
      const { error, value } = createRecordSchema.validate(req.body);
      if (error) {
        return res.status(400).json(errorResponse(error.details[0].message, 400));
      }

      const record = await recordService.createRecord({
        ...value,
        createdBy: req.user!.id,
      });

      res.status(201).json(
        successResponse(record, "Record created successfully", 201)
      );
    } catch (err) {
      next(err);
    }
  }

  /**
   * Get all records with filtering
   * GET /api/records?page=1&limit=10&type=expense&category=food&startDate=2024-01-01&endDate=2024-12-31
   */
  async getAllRecords(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate query parameters
      const { error, value } = recordFilterSchema.validate(req.query);
      if (error) {
        return res.status(400).json(errorResponse(error.details[0].message, 400));
      }

      const filters = {
        startDate: value.startDate,
        endDate: value.endDate,
        type: value.type,
        category: value.category,
        page: value.page || 1,
        limit: value.limit || 10,
      };

      const result = await recordService.getAllRecords(req.user!.id, filters);
      res.json(successResponse(result, "Records fetched successfully"));
    } catch (err) {
      next(err);
    }
  }

  /**
   * Get single record by ID
   * GET /api/records/:id
   */
  async getRecordById(req: Request, res: Response, next: NextFunction) {
    try {
      const record = await recordService.getRecordById(req.params.id);
      res.json(successResponse(record, "Record fetched successfully"));
    } catch (err) {
      next(err);
    }
  }

  /**
   * Update financial record
   * PUT /api/records/:id
   */
  async updateRecord(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate request body
      const { error, value } = updateRecordSchema.validate(req.body);
      if (error) {
        return res.status(400).json(errorResponse(error.details[0].message, 400));
      }

      const record = await recordService.updateRecord(
        req.params.id,
        req.user!.id,
        value
      );
      res.json(successResponse(record, "Record updated successfully"));
    } catch (err) {
      next(err);
    }
  }

  /**
   * Delete financial record (soft delete)
   * DELETE /api/records/:id
   */
  async deleteRecord(req: Request, res: Response, next: NextFunction) {
    try {
      await recordService.deleteRecord(req.params.id, req.user!.id);
      res.json(successResponse(null, "Record deleted successfully"));
    } catch (err) {
      next(err);
    }
  }

  /**
   * Get dashboard statistics
   * GET /api/records/dashboard/statistics?startDate=2024-01-01&endDate=2024-12-31
   */
  async getStatistics(req: Request, res: Response, next: NextFunction) {
    try {
      const startDate = req.query.startDate ? new Date(req.query.startDate as string) : undefined;
      const endDate = req.query.endDate ? new Date(req.query.endDate as string) : undefined;

      const statistics = await recordService.getStatistics(req.user!.id, startDate, endDate);
      res.json(successResponse(statistics, "Statistics fetched successfully"));
    } catch (err) {
      next(err);
    }
  }

  /**
   * Get category-wise totals
   * GET /api/records/dashboard/category-totals
   */
  async getCategoryWiseTotals(req: Request, res: Response, next: NextFunction) {
    try {
      const totals = await recordService.getCategoryWiseTotals(req.user!.id);
      res.json(successResponse(totals, "Category totals fetched successfully"));
    } catch (err) {
      next(err);
    }
  }

  /**
   * Get monthly trends
   * GET /api/records/dashboard/monthly-trends?months=6
   */
  async getMonthlyTrends(req: Request, res: Response, next: NextFunction) {
    try {
      const months = parseInt(req.query.months as string) || 6;
      const trends = await recordService.getMonthlyTrends(req.user!.id, months);
      res.json(successResponse(trends, "Monthly trends fetched successfully"));
    } catch (err) {
      next(err);
    }
  }

  /**
   * Get recent transactions
   * GET /api/records/dashboard/recent?limit=5
   */
  async getRecentTransactions(req: Request, res: Response, next: NextFunction) {
    try {
      const limit = parseInt(req.query.limit as string) || 5;
      const transactions = await recordService.getRecentTransactions(req.user!.id, limit);
      res.json(successResponse(transactions, "Recent transactions fetched successfully"));
    } catch (err) {
      next(err);
    }
  }
}

export const recordController = new RecordController();
