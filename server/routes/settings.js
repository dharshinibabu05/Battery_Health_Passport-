// import express from "express";
// import Settings from "../components/settings.js";

// const router = express.Router();

// // GET user settings
// router.get("/:id", async (req, res) => {
//   try {
//     const settings = await Settings.findOne({ userId: req.params.id });
//     if (!settings) return res.status(404).json({ error: "User not found" });
//     res.json(settings);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // PUT update settings
// router.put("/:id", async (req, res) => {
//   try {
//     const updated = await Settings.findOneAndUpdate(
//       { userId: req.params.id },
//       { $set: req.body },
//       { new: true, upsert: true } // creates if doesn't exist
//     );
//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// export default router;

import express from "express";
import Settings from "../components/settings.js";

const router = express.Router();

// GET user settings
router.get("/:id", async (req, res) => {
  try {
    const settings = await Settings.findOne({ userId: req.params.id });
    if (!settings) return res.status(404).json({ error: "User not found" });
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update settings
router.put("/:id", async (req, res) => {
  try {
    // Ensure nested objects exist to avoid overwriting
    const payload = {
      name: req.body.name || "",
      email: req.body.email || "",
      evDetails: {
        model: req.body.evDetails?.model || "",
        batteryId: req.body.evDetails?.batteryId || "",
      },
      preferences: {
        theme: req.body.preferences?.theme || "light",
        temperatureUnit: req.body.preferences?.temperatureUnit || "°C",
      },
    };

    const updated = await Settings.findOneAndUpdate(
      { userId: req.params.id },
      { $set: payload },
      { new: true, upsert: true } // create if doesn't exist
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

