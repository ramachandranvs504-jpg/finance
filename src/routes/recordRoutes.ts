import { Router } from "express";
import { recordController } from "../controllers/recordController";
import { authenticateToken, requireAnalystOrAdmin } from "../middlewares/auth";

const router = Router();

/**
 * All record routes require authentication
 */
router.use(authenticateToken);

/**
 * @swagger
 * /api/records/dashboard/statistics:
 *   get:
 *     summary: Get Financial Statistics (Analyst/Admin)
 *     description: Get comprehensive financial statistics including total income, expenses, count of records, and net balance. Analyst or Admin access required.
 *     tags:
 *       - Dashboard Analytics
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter records from this date (YYYY-MM-DD)
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter records until this date (YYYY-MM-DD)
 *     responses:
 *       200:
 *         description: Statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Statistics'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Analyst or Admin access required
 */
router.get("/dashboard/statistics", requireAnalystOrAdmin, (req, res, next) =>
  recordController.getStatistics(req, res, next)
);

/**
 * @swagger
 * /api/records/dashboard/category-totals:
 *   get:
 *     summary: Get Category-wise Totals (Analyst/Admin)
 *     description: Get total amount breakdown by category for income and expense. Useful for category-based analysis and visualization.
 *     tags:
 *       - Dashboard Analytics
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter records from this date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter records until this date
 *     responses:
 *       200:
 *         description: Category totals retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       category:
 *                         type: string
 *                         example: "Travel"
 *                       incomeTotal:
 *                         type: number
 *                         example: 5000
 *                       expenseTotal:
 *                         type: number
 *                         example: 3500
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Analyst or Admin access required
 */
router.get("/dashboard/category-totals", requireAnalystOrAdmin, (req, res, next) =>
  recordController.getCategoryWiseTotals(req, res, next)
);

/**
 * @swagger
 * /api/records/dashboard/monthly-trends:
 *   get:
 *     summary: Get Monthly Trends (Analyst/Admin)
 *     description: Get month-by-month trend data for income and expenses. Useful for trend analysis and forecasting.
 *     tags:
 *       - Dashboard Analytics
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for trend analysis
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for trend analysis
 *     responses:
 *       200:
 *         description: Monthly trends retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       month:
 *                         type: string
 *                         example: "2024-01"
 *                       incomeTotal:
 *                         type: number
 *                       expenseTotal:
 *                         type: number
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Analyst or Admin access required
 */
router.get("/dashboard/monthly-trends", requireAnalystOrAdmin, (req, res, next) =>
  recordController.getMonthlyTrends(req, res, next)
);

/**
 * @swagger
 * /api/records/dashboard/recent:
 *   get:
 *     summary: Get Recent Transactions (Analyst/Admin)
 *     description: Get the most recent financial transactions. Useful for quick overview of latest activity.
 *     tags:
 *       - Dashboard Analytics
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Maximum number of records to return
 *     responses:
 *       200:
 *         description: Recent transactions retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/FinancialRecord'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Analyst or Admin access required
 */
router.get("/dashboard/recent", requireAnalystOrAdmin, (req, res, next) =>
  recordController.getRecentTransactions(req, res, next)
);

/**
 * @swagger
 * /api/records:
 *   get:
 *     summary: Get All Financial Records
 *     description: Retrieve all financial records with optional filtering. Viewers see only, Analysts and Admins can modify.
 *     tags:
 *       - Financial Records
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: ["Income", "Expense"]
 *         description: Filter by transaction type
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category (exact match)
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter from this date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter until this date
 *       - in: query
 *         name: minAmount
 *         schema:
 *           type: number
 *         description: Minimum amount filter
 *       - in: query
 *         name: maxAmount
 *         schema:
 *           type: number
 *         description: Maximum amount filter
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Maximum records per page
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Records retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/FinancialRecord'
 *       401:
 *         description: Unauthorized
 */
router.get("/", (req, res, next) =>
  recordController.getAllRecords(req, res, next)
);

/**
 * @swagger
 * /api/records:
 *   post:
 *     summary: Create Financial Record (Analyst/Admin)
 *     description: Create a new financial record (income or expense). Analyst or Admin access required.
 *     tags:
 *       - Financial Records
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateRecordRequest'
 *           example:
 *             amount: 1500.50
 *             type: "Expense"
 *             category: "Travel"
 *             date: "2024-01-15"
 *             notes: "Business flight to NYC"
 *     responses:
 *       201:
 *         description: Record created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/FinancialRecord'
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Analyst or Admin access required
 */
router.post("/", requireAnalystOrAdmin, (req, res, next) =>
  recordController.createRecord(req, res, next)
);

/**
 * @swagger
 * /api/records/{id}:
 *   get:
 *     summary: Get Record by ID
 *     description: Retrieve details of a specific financial record by its ID.
 *     tags:
 *       - Financial Records
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Record MongoDB ID
 *     responses:
 *       200:
 *         description: Record retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/FinancialRecord'
 *       404:
 *         description: Record not found
 *       401:
 *         description: Unauthorized
 */
router.get("/:id", (req, res, next) =>
  recordController.getRecordById(req, res, next)
);

/**
 * @swagger
 * /api/records/{id}:
 *   put:
 *     summary: Update Financial Record (Analyst/Admin)
 *     description: Update an existing financial record. Analyst or Admin access required.
 *     tags:
 *       - Financial Records
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Record MongoDB ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateRecordRequest'
 *           example:
 *             amount: 1600.75
 *             type: "Expense"
 *             category: "Travel"
 *             date: "2024-01-15"
 *             notes: "Updated expense"
 *     responses:
 *       200:
 *         description: Record updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/FinancialRecord'
 *       404:
 *         description: Record not found
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Analyst or Admin access required
 */
router.put("/:id", requireAnalystOrAdmin, (req, res, next) =>
  recordController.updateRecord(req, res, next)
);

/**
 * @swagger
 * /api/records/{id}:
 *   delete:
 *     summary: Delete Financial Record (Analyst/Admin)
 *     description: Soft delete a financial record (marks as deleted without removing). Analyst or Admin access required.
 *     tags:
 *       - Financial Records
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Record MongoDB ID to delete
 *     responses:
 *       200:
 *         description: Record deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       404:
 *         description: Record not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Analyst or Admin access required
 */
router.delete("/:id", requireAnalystOrAdmin, (req, res, next) =>
  recordController.deleteRecord(req, res, next)
);

export default router;
