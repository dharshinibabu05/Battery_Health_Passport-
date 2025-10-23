import express from "express";
import Battery from "../components/battery.js"; // battery telemetry model

const router = express.Router();

// Example thresholds
const TEMP_THRESHOLD = 60; // °C
const SOH_THRESHOLD = 70;  // %
const SOC_MIN = 10;        // %
const SOC_MAX = 95;        // %

router.get("/", async (req, res) => {
  try {
    // Fetch the latest battery record
    const latest = await Battery.findOne().sort({ createdAt: -1 });

    if (!latest) return res.json({ alerts: [] });

    const alerts = [];

    // Overheating
    if (latest.temperature > TEMP_THRESHOLD) {
      alerts.push("⚠️ Overheating warning");
    }

    // Abnormal degradation
    if (latest.soh < SOH_THRESHOLD) {
      alerts.push("🔋 Abnormal degradation alert");
    }

    // Overcharge / Deep discharge
    if (latest.soc > SOC_MAX || latest.soc < SOC_MIN) {
      alerts.push("🔌 Overcharge/Deep discharge risk");
    }

    res.json({ alerts });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
