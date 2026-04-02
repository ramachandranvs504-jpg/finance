import Joi from "joi";

/**
 * User creation/update validation schema
 */
export const createUserSchema = Joi.object({
  name: Joi.string().trim().min(3).max(100).required().messages({
    "string.base": "Name must be a string",
    "string.min": "Name must be at least 3 characters",
    "string.max": "Name cannot exceed 100 characters",
    "any.required": "Name is required",
  }),
  email: Joi.string().email().lowercase().required().messages({
    "string.email": "Invalid email format",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(6).max(50).required().messages({
    "string.min": "Password must be at least 6 characters",
    "string.max": "Password cannot exceed 50 characters",
    "any.required": "Password is required",
  }),
  role: Joi.string().valid("Viewer", "Analyst", "Admin").optional().messages({
    "any.only": "Role must be Viewer, Analyst, or Admin",
  }),
  status: Joi.string().valid("active", "inactive").optional().messages({
    "any.only": "Status must be active or inactive",
  }),
});

export const updateUserSchema = Joi.object({
  name: Joi.string().trim().min(3).max(100).optional(),
  email: Joi.string().email().lowercase().optional(),
  role: Joi.string().valid("Viewer", "Analyst", "Admin").optional(),
  status: Joi.string().valid("active", "inactive").optional(),
}).min(1);

/**
 * Login validation schema
 */
export const loginSchema = Joi.object({
  email: Joi.string().email().lowercase().required().messages({
    "string.email": "Invalid email format",
    "any.required": "Email is required",
  }),
  password: Joi.string().required().messages({
    "any.required": "Password is required",
  }),
});
