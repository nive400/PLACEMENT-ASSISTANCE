import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

const SyllabusUpload = () => {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();
    setAnalyzing(true);
    
    const formData = new FormData();
    formData.append('syllabus', file);

    try {
      const response = await axios.post(`${API_BASE_URL}/api/analyze-syllabus`, formData);
      setResults(response.data);
    } catch (error) {
      console.error('Error analyzing syllabus:', error);
      alert('Failed to analyze syllabus. Is the backend running?');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 transition-colors duration-300">
      <h3 className="text-2xl font-bold mb-4 dark:text-white">Syllabus-Based Assessment</h3>
      <p className="text-slate-600 dark:text-slate-400 mb-6">Upload your college syllabus to extract topics and generate personalized quizzes.</p>
      
      <form onSubmit={handleUpload}>
        <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-8 text-center mb-4">
          <input 
            type="file" 
            id="syllabus" 
            className="hidden" 
            onChange={(e) => setFile(e.target.files[0])}
          />
          <label htmlFor="syllabus" className="cursor-pointer">
            <div className="text-primary font-semibold">{file ? file.name : 'Click to upload PDF/Text Syllabus'}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400 mt-2">Max file size: 5MB</div>
          </label>
        </div>
        <button 
          type="submit"
          disabled={!file || analyzing}
          className="w-full bg-primary text-white py-3 rounded-lg font-bold disabled:opacity-50"
        >
          {analyzing ? 'AI Extracting Topics...' : 'Analyze Syllabus'}
        </button>
      </form>

      {results && (
        <div className="mt-8">
          <h4 className="font-bold mb-3 text-slate-700 dark:text-slate-300">Topic-wise Readiness Score:</h4>
          <div className="space-y-4">
            {results.topics.map((topic, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1 dark:text-slate-400">
                  <span>{topic.name}</span>
                  <span className="font-bold dark:text-slate-200">{topic.score}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full" 
                    style={{ width: `${topic.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SyllabusUpload;
