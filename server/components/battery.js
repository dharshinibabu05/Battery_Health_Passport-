import mongoose from "mongoose";

const batterySchema = new mongoose.Schema({
  soc: { type: Number, required: true },
  soh: { type: Number, required: true },
  temperature: { type: Number, required: true },
  voltage: { type: Number, required: true },
  current: { type: Number, required: true }
}, { timestamps: true });  

const Battery = mongoose.model("Battery", batterySchema);
export default Battery;
