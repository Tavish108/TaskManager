// validators/validation.js
const Joi = require("joi");

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("Admin", "Member").optional(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const projectSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  description: Joi.string().max(1000).optional(),
});

const taskSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  description: Joi.string().max(1000).optional(),
  status: Joi.string().valid("To Do", "In Progress", "Done").optional(),
  priority: Joi.string().valid("Low", "Medium", "High").optional(),
  dueDate: Joi.date().optional(),
  assignedTo: Joi.string().optional(), // ObjectId as string
});

module.exports = {
  registerSchema,
  loginSchema,
  projectSchema,
  taskSchema,
};