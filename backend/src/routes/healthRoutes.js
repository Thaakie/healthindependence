import express from "express";
import { createRecord, getDashboard, getRecords } from "../controllers/healthController.js";

const router = express.Router();

router.post("/health-records", createRecord);
router.get("/health-records", getRecords);
router.get("/dashboard", getDashboard);

export default router;
