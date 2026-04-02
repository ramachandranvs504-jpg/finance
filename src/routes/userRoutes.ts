import { Router } from "express";
import { userController } from "../controllers/userController";
import { authenticateToken, requireAdmin } from "../middlewares/auth";

const router = Router();

/**
 * @swagger
 * /api/users/login:
 *   post:
 *     summary: User Login
 *     description: Authenticate user with email and password. Returns JWT token.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *           examples:
 *             example1:
 *               value:
 *                 email: "john@example.com"
 *                 password: "SecurePassword123!"
 *     responses:
 *       200:
 *         description: Login successful. Token returned for authenticated API calls.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *             example:
 *               success: true
 *               data:
 *                 token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *                 user:
 *                   _id: "507f1f77bcf86cd799439011"
 *                   name: "John Doe"
 *                   email: "john@example.com"
 *                   role: "Analyst"
 *                   status: "active"
 *       401:
 *         description: Invalid email or password
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       400:
 *         description: Email and password are required
 */
router.post("/login", (req, res, next) => userController.login(req, res, next));

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get All Users (Admin only)
 *     description: Retrieve a list of all users in the system. Admin access required.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully retrieved all users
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
 *                     $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized - Token not provided or invalid
 *       403:
 *         description: Forbidden - Admin access required
 */
router.get("/", authenticateToken, requireAdmin, (req, res, next) =>
  userController.getAllUsers(req, res, next)
);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get User by ID
 *     description: Retrieve details of a specific user by their ID. Own data or Admin access required.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: User MongoDB ID
 *         example: "507f1f77bcf86cd799439011"
 *     responses:
 *       200:
 *         description: User details retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       404:
 *         description: User not found
 *       401:
 *         description: Unauthorized - Token not provided or invalid
 */
router.get("/:id", authenticateToken, (req, res, next) =>
  userController.getUserById(req, res, next)
);

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create New User (Admin only)
 *     description: Create a new user account with specified role. Admin access required.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserRequest'
 *           example:
 *             name: "Jane Smith"
 *             email: "jane@example.com"
 *             password: "SecurePassword123!"
 *             role: "Analyst"
 *             status: "active"
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       409:
 *         description: Email already exists
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized - Token not provided or invalid
 *       403:
 *         description: Forbidden - Admin access required
 */
router.post("/", authenticateToken, requireAdmin, (req, res, next) =>
  userController.createUser(req, res, next)
);

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Update User (Admin only)
 *     description: Update user information such as name, email, or role. Admin access required.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: User MongoDB ID
 *         example: "507f1f77bcf86cd799439011"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateUserRequest'
 *           example:
 *             name: "Jane Smith"
 *             email: "jane.smith@example.com"
 *             role: "Analyst"
 *     responses:
 *       200:
 *         description: User updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       404:
 *         description: User not found
 *       409:
 *         description: Email already exists
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Admin access required
 */
router.put("/:id", authenticateToken, requireAdmin, (req, res, next) =>
  userController.updateUser(req, res, next)
);

/**
 * @swagger
 * /api/users/{id}/status:
 *   patch:
 *     summary: Update User Status (Admin only)
 *     description: Activate or deactivate a user account. Admin access required.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: User MongoDB ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateStatusRequest'
 *           example:
 *             status: "active"
 *     responses:
 *       200:
 *         description: User status updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       404:
 *         description: User not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Admin access required
 */
router.patch("/:id/status", authenticateToken, requireAdmin, (req, res, next) =>
  userController.updateUserStatus(req, res, next)
);

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Delete User (Admin only)
 *     description: Permanently delete a user account. Admin access required. This action is irreversible.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: User MongoDB ID to delete
 *     responses:
 *       200:
 *         description: User deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       404:
 *         description: User not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Admin access required
 */
router.delete("/:id", authenticateToken, requireAdmin, (req, res, next) =>
  userController.deleteUser(req, res, next)
);

export default router;
