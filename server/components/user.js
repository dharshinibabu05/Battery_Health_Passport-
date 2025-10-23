import mongoose from "mongoose";
import Joi from "joi";

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true, minlength: 2 },
  lastName: { type: String, required: true, trim: true, minlength: 2 },
  email: { type: String, required: true, trim: true, unique: true },
  evRegistrationNumber: { type: String, required: true, unique: true, trim: true },
  passwordHash: { type: String, required: true },

  // New fields for profile
  evDetails: {
    model: { type: String, default: "" },
    batteryId: { type: String, default: "" }
  },
  preferences: {
    theme: { type: String, enum: ["light", "dark"], default: "light" },
    temperatureUnit: { type: String, enum: ["°C", "°F"], default: "°C" }
  }
}, { timestamps: true });

export const User = mongoose.model("User", userSchema);

// Validation schemas
export const registerSchema = Joi.object({
  firstName: Joi.string().min(2).required(),
  lastName: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  evRegistrationNumber: Joi.string().alphanum().min(6).max(15).required(),
  password: Joi.string().min(6).required()
});

export const loginSchema = Joi.object({
  evRegistrationNumber: Joi.string().alphanum().required(),
  password: Joi.string().min(6).required()
});
