import { User, IUser, UserRole } from "../models/User";
import { hashPassword, comparePassword } from "../utils/password";
import { generateToken } from "../utils/jwt";
import {
  ValidationError,
  AuthenticationError,
  NotFoundError,
} from "../utils/errors";

/**
 * User Service - Handles all user-related business logic
 */
export class UserService {
  /**
   * Create a new user
   */
  async createUser(data: {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
    status?: "active" | "inactive";
  }): Promise<IUser> {
    // Check if user already exists
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
      throw new ValidationError("Email already registered");
    }

    // Hash password
    const hashedPassword = await hashPassword(data.password);

    // Create user
    const user = await User.create({
      ...data,
      password: hashedPassword,
    });

    return user;
  }

  /**
   * Get user by ID
   */
  async getUserById(userId: string): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user) {
      throw new NotFoundError("User");
    }
    return user;
  }

  /**
   * Get user by email
   */
  async getUserByEmail(email: string): Promise<IUser | null> {
    const user = await User.findOne({ email }).select("+password");
    return user as IUser | null;
  }

  /**
   * Get all users with pagination
   */
  async getAllUsers(
    page: number = 1,
    limit: number = 10,
    role?: UserRole,
    status?: string
  ): Promise<{
    users: IUser[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const skip = (page - 1) * limit;
    const filter: any = {};

    if (role) filter.role = role;
    if (status) filter.status = status;

    const [users, total] = await Promise.all([
      User.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
      User.countDocuments(filter),
    ]);

    return {
      users,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  /**
   * Update user
   */
  async updateUser(
    userId: string,
    data: Partial<{
      name: string;
      email: string;
      role: UserRole;
      status: "active" | "inactive";
    }>
  ): Promise<IUser> {
    // Check if email is already taken by another user
    if (data.email) {
      const existingUser = await User.findOne({
        email: data.email,
        _id: { $ne: userId },
      });
      if (existingUser) {
        throw new ValidationError("Email already in use");
      }
    }

    const user = await User.findByIdAndUpdate(userId, data, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      throw new NotFoundError("User");
    }

    return user;
  }

  /**
   * Activate/Deactivate user
   */
  async updateUserStatus(userId: string, status: "active" | "inactive"): Promise<IUser> {
    const user = await User.findByIdAndUpdate(userId, { status }, { new: true });

    if (!user) {
      throw new NotFoundError("User");
    }

    return user;
  }

  /**
   * Login user
   */
  async login(email: string, password: string): Promise<{ user: IUser; token: string }> {
    // Find user and get password
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await comparePassword(password, user.password))) {
      throw new AuthenticationError("Invalid email or password");
    }

    if (user.status === "inactive") {
      throw new AuthenticationError("User account is inactive");
    }

    // Generate JWT token
    const token = generateToken({
      id: user._id,
      email: user.email,
      role: user.role,
    });

    return { user, token };
  }

  /**
   * Delete user (admin only)
   */
  async deleteUser(userId: string): Promise<void> {
    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      throw new NotFoundError("User");
    }
  }
}

export const userService = new UserService();
