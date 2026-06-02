import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/appError.js";
import {
  createRecord as createHealthRecord,
  getAllRecords,
  getChartData,
  getLatestSummary,
} from "../services/healthService.js";

const validateRecordPayload = (payload) => {
  const requiredFields = [
    "user_id",
    "blood_pressure",
    "weight",
    "heart_rate",
    "water_intake",
  ];

  for (const field of requiredFields) {
    if (payload[field] === undefined || payload[field] === null || payload[field] === "") {
      throw new AppError(`Field ${field} is required`, 400);
    }
  }
};

export const createRecord = asyncHandler(async (req, res) => {
  validateRecordPayload(req.body);

  const record = await createHealthRecord(req.body);

  res.status(201).json({
    success: true,
    data: record,
  });
});

export const getRecords = asyncHandler(async (req, res) => {
  const userId = req.query.userId ? Number(req.query.userId) : null;
  const records = await getAllRecords(userId);

  res.json({
    success: true,
    data: records,
  });
});

export const getDashboard = asyncHandler(async (req, res) => {
  const userId = Number(req.query.userId);
  const period = req.query.period === "weekly" ? "weekly" : "daily";

  if (!userId) {
    throw new AppError("Query parameter userId is required", 400);
  }

  const [latest, chartData] = await Promise.all([
    getLatestSummary(userId),
    getChartData(userId, period),
  ]);

  res.json({
    success: true,
    data: {
      latest,
      chartData,
      period,
    },
  });
});
