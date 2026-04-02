import Joi from "joi";

/**
 * Financial record creation validation schema
 */
export const createRecordSchema = Joi.object({
  amount: Joi.number().positive().precision(2).required().messages({
    "number.positive": "Amount must be greater than 0",
    "any.required": "Amount is required",
  }),
  type: Joi.string().valid("income", "expense").required().messages({
    "any.only": "Type must be income or expense",
    "any.required": "Type is required",
  }),
  category: Joi.string().trim().min(2).max(50).required().messages({
    "string.min": "Category must be at least 2 characters",
    "string.max": "Category cannot exceed 50 characters",
    "any.required": "Category is required",
  }),
  date: Joi.date().optional().messages({
    "date.base": "Date must be a valid date",
  }),
  notes: Joi.string().trim().max(500).optional().messages({
    "string.max": "Notes cannot exceed 500 characters",
  }),
});

/**
 * Financial record update validation schema
 */
export const updateRecordSchema = Joi.object({
  amount: Joi.number().positive().precision(2).optional(),
  type: Joi.string().valid("income", "expense").optional(),
  category: Joi.string().trim().min(2).max(50).optional(),
  date: Joi.date().optional(),
  notes: Joi.string().trim().max(500).optional(),
}).min(1);

/**
 * Query filter validation schema
 */
export const recordFilterSchema = Joi.object({
  startDate: Joi.date().optional(),
  endDate: Joi.date().optional(),
  type: Joi.string().valid("income", "expense").optional(),
  category: Joi.string().optional(),
  page: Joi.number().integer().min(1).optional(),
  limit: Joi.number().integer().min(1).max(100).optional(),
});
