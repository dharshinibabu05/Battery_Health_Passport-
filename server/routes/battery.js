// routes/battery.js
import express from "express";
import Joi from "joi";
import Battery from "../components/battery.js";

const router = express.Router();

// Joi validation
const batteryJoiSchema = Joi.object({
  soc: Joi.number().required(),
  soh: Joi.number().required(),
  temperature: Joi.number().required(),
  voltage: Joi.number().required(),
  current: Joi.number().required(),
});

// POST: save battery data
router.post("/", async (req, res) => {
  const { error } = batteryJoiSchema.validate(req.body);
  if (error) return res.status(400).json({ success: false, message: error.details[0].message });

  try {
    const data = new Battery(req.body);
    await data.save();
    res.status(201).json({ success: true, message: "Battery data saved", data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error saving battery data" });
  }
});

// GET: fetch latest battery data
router.get("/latest", async (_req, res) => {
  try {
    const latest = await Battery.findOne().sort({ timestamp: -1 });
    if (!latest) return res.status(404).json({ success: false, message: "No battery data found" });
    res.json({ success: true, data: latest });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error fetching battery data" });
  }
});

export default router;
