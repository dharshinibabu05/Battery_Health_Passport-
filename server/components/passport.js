import mongoose from "mongoose";

const passportSchema = new mongoose.Schema({
  batteryId: { type: String, required: true, unique: true },
  manufacturer: { type: String, required: true },
  model: { type: String, required: true },
  installationDate: { type: Date, required: true },
  healthStatus: { type: String, required: true },
  cycles: { type: Number, required: true },
  predictedLifespan: { type: String, required: true },
  warrantyInfo: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model("Passport", passportSchema);
