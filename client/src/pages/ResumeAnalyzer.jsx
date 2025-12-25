import { useState } from "react";
import api from "../services/api";
import axios from "axios";


export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");

  const submitResume = async () => {
  const formData = new FormData();
  formData.append("resume", file);

  const res = await api.post("/resume/analyze", formData);
  setResult(res.data.analysis);
};

  return (
  <div className="flex flex-col items-center p-10 bg-gray-50 min-h-screen">
    {/* Title Section */}
    <h2 className="p-10 text-3xl font-bold text-blue-600 mb-6">AI Resume Analyzer</h2>
    
    {/* Input Section - Stacked vertically for simplicity */}
    <div className="bg-white p-6 border rounded-lg shadow-sm max-w-md">
      <p className="font-medium mb-2">Upload your resume</p>
      
      <input 
        type="file" 
        onChange={(e) => setFile(e.target.files[0])} 
        className="p-5 block w-full text-sm text-gray-500 mb-4"
      />
      
      <button 
        onClick={submitResume} 
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
      >
        Analyze Resume
      </button>
    </div>

    {/* Result Section */}
    {result && (
      <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded text-gray-700">
        <p className="font-bold text-green-800">Result:</p>
        <p>{result}</p>
      </div>
    )}
  </div>
);
}
