import { Request, Response, NextFunction } from "express";
import { userService } from "../services/userService";
import { successResponse, errorResponse } from "../utils/response";
import { createUserSchema, updateUserSchema, loginSchema } from "../validators/userValidator";

/**
 * User Controller - Handles HTTP requests for user operations
 */
export class UserController {
  /**
   * Create a new user (Admin only)
   * POST /api/users
   */
  async createUser(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate request body
      const { error, value } = createUserSchema.validate(req.body);
      if (error) {
        return res.status(400).json(errorResponse(error.details[0].message, 400));
      }

      const user = await userService.createUser(value);
      res.status(201).json(
        successResponse(user, "User created successfully", 201)
      );
    } catch (err) {
      next(err);
    }
  }

  /**
   * Get all users (Admin only)
   * GET /api/users?page=1&limit=10&role=Viewer&status=active
   */
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const role = req.query.role as any;
      const status = req.query.status as string;

      const result = await userService.getAllUsers(page, limit, role, status);
      res.json(successResponse(result, "Users fetched successfully"));
    } catch (err) {
      next(err);
    }
  }

  /**
   * Get single user by ID
   * GET /api/users/:id
   */
  async getUserById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.getUserById(req.params.id);
      res.json(successResponse(user, "User fetched successfully"));
    } catch (err) {
      next(err);
    }
  }

  /**
   * Update user (Admin or self)
   * PUT /api/users/:id
   */
  async updateUser(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate request body
      const { error, value } = updateUserSchema.validate(req.body);
      if (error) {
        return res.status(400).json(errorResponse(error.details[0].message, 400));
      }

      const user = await userService.updateUser(req.params.id, value);
      res.json(successResponse(user, "User updated successfully"));
    } catch (err) {
      next(err);
    }
  }

  /**
   * Change user status
   * PATCH /api/users/:id/status
   */
  async updateUserStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { status } = req.body;

      if (!["active", "inactive"].includes(status)) {
        return res.status(400).json(errorResponse("Invalid status value", 400));
      }

      const user = await userService.updateUserStatus(req.params.id, status);
      res.json(
        successResponse(user, `User ${status} successfully`)
      );
    } catch (err) {
      next(err);
    }
  }

  /**
   * Delete user (Admin only)
   * DELETE /api/users/:id
   */
  async deleteUser(req: Request, res: Response, next: NextFunction) {
    try {
      await userService.deleteUser(req.params.id);
      res.json(successResponse(null, "User deleted successfully"));
    } catch (err) {
      next(err);
    }
  }

  /**
   * Login user
   * POST /api/auth/login
   */
  async login(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate request body
      const { error, value } = loginSchema.validate(req.body);
      if (error) {
        return res.status(400).json(errorResponse(error.details[0].message, 400));
      }

      const result = await userService.login(value.email, value.password);
      res.json(
        successResponse(
          { user: result.user, token: result.token },
          "Login successful"
        )
      );
    } catch (err) {
      next(err);
    }
  }
}

export const userController = new UserController();
