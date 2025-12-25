import { useState } from "react";
import axios from "axios";
import api from "../services/api";

export default function StudyPlan() {
  const [goal, setGoal] = useState("");
  const [plan, setPlan] = useState("");

  const getPlan = async () => {
  const res = await api.post("/study/plan", { goal });
  setPlan(res.data.plan);
};

  return (
    <div className="flex items-center flex-col min-h-screen p-10 bg-gray-50">
      <h2 className=" p-10 text-2xl font-bold">Study Plan Predictor</h2>
      <input
        className="border p-2 border-gray-300 rounded mb-4 w-1/3"
        placeholder="Your Goal (e.g Full Stack)"
        onChange={(e) => setGoal(e.target.value)}
      />
      <button onClick={getPlan} className=" border p-1 rounded radius-2 hover:bg-gray-300">Predict</button>
      <pre>{plan}</pre>
    </div>
  );
}
