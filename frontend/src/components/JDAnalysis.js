import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

const JDAnalysis = () => {
  const [jdText, setJdText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setAnalyzing(true);
    
    try {
      const response = await axios.post(`${API_BASE_URL}/api/analyze-jd`, { jdText });
      setResults(response.data);
    } catch (error) {
      console.error('Error analyzing JD:', error);
      alert('Failed to analyze Job Description.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 transition-colors duration-300">
      <h3 className="text-2xl font-bold mb-4 dark:text-white">Job Description Analysis</h3>
      <p className="text-slate-600 dark:text-slate-400 mb-6">Paste a company job posting to extract required skills and conduct a role-specific mock test.</p>
      
      <form onSubmit={handleAnalyze}>
        <textarea 
          className="w-full h-32 p-4 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg mb-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          placeholder="Paste Job Description here..."
          value={jdText}
          onChange={(e) => setJdText(e.target.value)}
        ></textarea>
        <button 
          type="submit"
          disabled={!jdText || analyzing}
          className="w-full bg-slate-900 dark:bg-primary text-white py-3 rounded-lg font-bold disabled:opacity-50 transition-colors"
        >
          {analyzing ? 'AI Analyzing JD...' : 'Match Skills'}
        </button>
      </form>

      {results && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-slate-700 dark:text-slate-300">Skill Gap Analysis:</h4>
            <span className="text-2xl font-bold text-primary">{results.matchPercentage}% Match</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {results.skills.map((s, i) => (
              <span 
                key={i} 
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  s.match ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800'
                }`}
              >
                {s.skill} {s.match ? '✓' : '✗'}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default JDAnalysis;
