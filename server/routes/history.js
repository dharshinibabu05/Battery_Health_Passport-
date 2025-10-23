// routes/history.js
import express from "express";
import mongoose from "mongoose";

const router = express.Router();

// Reuse Battery Schema (from server.js or make a separate model file)
const BatterySchema = new mongoose.Schema({
  soc: Number,
  soh: Number,
  temperature: Number,
  voltage: Number,
  current: Number,
  timestamp: { type: Date, default: Date.now }
});

const Battery = mongoose.models.Battery || mongoose.model("Battery", BatterySchema);

// ✅ Get last N records (for graphs)
router.get("/recent/:limit", async (req, res) => {
  try {
    const limit = parseInt(req.params.limit) || 50;
    const data = await Battery.find().sort({ timestamp: -1 }).limit(limit);
    res.json(data.reverse()); // reverse → oldest → newest
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error fetching history" });
  }
});

// ✅ Export data as CSV
router.get("/export/csv", async (req, res) => {
  try {
    const data = await Battery.find().sort({ timestamp: -1 });
    let csv = "Timestamp,SoC,SoH,Temperature,Voltage,Current\n";
    data.forEach(d => {
      csv += `${d.timestamp},${d.soc},${d.soh},${d.temperature},${d.voltage},${d.current}\n`;
    });
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=battery_history.csv");
    res.send(csv);
  } catch (err) {
    res.status(500).json({ error: "Error exporting CSV" });
  }
});

export default router;
