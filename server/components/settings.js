// backend/components/Settings.js
import mongoose from "mongoose";

const SettingsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: String,
  email: String,
  evDetails: {
    model: String,
    batteryId: String,
  },
  preferences: {
    theme: { type: String, default: "light" },
    temperatureUnit: { type: String, default: "°C" },
  },
});

export default mongoose.model("Settings", SettingsSchema);
