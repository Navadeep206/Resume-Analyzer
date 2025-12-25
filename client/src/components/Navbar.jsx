import { Link } from "react-router-dom";
export default function Navbar() {
    return(
        <nav className="flex justify-between p-4 bg-black text-white">
      <h1 className="font-bold text-xl">AI Career SaaS</h1>
      <div className="space-x-4">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/resume-analyzer">Resume</Link>
        <Link to="/study-plan">Study Plan</Link>
        <Link to="/job-prediction">Jobs</Link>
        
      </div>
    </nav>
    );
}