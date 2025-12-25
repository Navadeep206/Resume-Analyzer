import { useEffect, useState } from "react";
import api from "../services/api";

export default function History() {
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    api.get("/resume/history").then((res) => setResumes(res.data));
  }, []);

  return (
    <div className="p-10">
      <h2 className="text-xl font-bold">Resume History</h2>
      {resumes.map((r, i) => (
        <div key={i} className="border p-3 my-2">
          {r.analysis}
        </div>
      ))}
    </div>
  );
}
