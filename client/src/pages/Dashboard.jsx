import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      <Link to="/resume-analyzer" className="card">Resume Analyzer</Link>
      <Link to="/study-plan" className="card">Study Plan Predictor</Link>
      <Link to="/job-prediction" className="card">Job Prediction</Link>
    </div>
  );
}
