import mongoose from "mongoose";

const schema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  goal: String,
  plan: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("StudyPlan", schema);
