import mongoose from "mongoose";

const schema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  analysis: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("ResumeResult", schema);
