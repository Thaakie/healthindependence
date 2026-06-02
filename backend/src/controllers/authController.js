import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/appError.js";
import { login as loginUser } from "../services/authService.js";

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new AppError("Email and password are required", 400);
  }

  const user = await loginUser({ email, password });

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  res.json({
    success: true,
    user,
  });
});
