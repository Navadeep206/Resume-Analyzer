import { useState } from "react";
import axios from "axios";

export default function JobPrediction() {
  const [skills, setSkills] = useState("");
  const [jobs, setJobs] = useState([]);

  const predictJobs = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post("/api/jobs/predict", { skills }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setJobs(res.data.jobs);
    } catch (error) {
      console.error("Prediction failed:", error);
    }
  };

  return (
    <div className="flex flex-col items-center p-10">
      <h2 className="p-10 text-2xl font-bold">Job Prediction</h2>
      <input
        className="border p-2 rounded mb-4 w-1/3 bg-gray-50"
        placeholder="Enter skills"
        onChange={(e) => setSkills(e.target.value)}
      />
      <button onClick={predictJobs} className="btn">Predict</button>
      <ul>
        {jobs.map((job, i) => <li key={i}>{job}</li>)}
      </ul>
    </div>
  );
}
