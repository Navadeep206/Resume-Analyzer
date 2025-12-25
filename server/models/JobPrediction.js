import mongoose from "mongoose";

const schema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  skills: String,
  jobs: [String],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("JobPrediction", schema);
