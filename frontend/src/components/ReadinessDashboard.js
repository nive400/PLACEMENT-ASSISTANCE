import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

const ReadinessDashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/readiness-score`);
        setData(response.data);
      } catch (error) {
        console.error('Error fetching readiness score:', error);
      }
    };
    fetchData();
  }, []);

  if (!data) return null;

  return (
    <section id="dashboard" className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4 dark:text-white">Personalized Training & Confidence Engine</h2>
        <p className="text-center text-slate-600 dark:text-slate-400 mb-12">AI-driven roadmap based on your current skill level and target job roles.</p>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1 bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col items-center justify-center text-center transition-colors">
            <h3 className="text-xl font-bold mb-6 text-slate-700 dark:text-slate-300">Job Readiness Score</h3>
            <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                    <circle 
                        cx="96" cy="96" r="80" 
                        stroke="currentColor" strokeWidth="12" fill="transparent" 
                        className="text-slate-100 dark:text-slate-700"
                    />
                    <circle 
                        cx="96" cy="96" r="80" 
                        stroke="currentColor" strokeWidth="12" fill="transparent" 
                        strokeDasharray={2 * Math.PI * 80}
                        strokeDashoffset={2 * Math.PI * 80 * (1 - data.overallScore / 100)}
                        className="text-primary"
                    />
                </svg>
                <span className="absolute text-5xl font-black text-slate-800 dark:text-white">{data.overallScore}%</span>
            </div>
            <p className="mt-6 text-slate-600 dark:text-slate-400 font-medium italic">
                “You are {data.overallScore}% ready for a {data.role} role.”
            </p>
          </div>

          <div className="md:col-span-2 space-y-8">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 transition-colors">
                <h3 className="text-xl font-bold mb-4 text-slate-700 dark:text-slate-300">Improvement Roadmap</h3>
                <div className="space-y-4">
                    {data.weakAreas.map((area, i) => (
                        <div key={i} className="flex items-start gap-4">
                            <div className="w-8 h-8 rounded-full bg-secondary-light/10 dark:bg-secondary/20 text-secondary flex items-center justify-center flex-shrink-0 font-bold">!</div>
                            <div>
                                <h4 className="font-bold text-slate-800 dark:text-white uppercase text-sm tracking-wider">Improve {area}</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">Identified as a gap from your JD analysis and syllabus assessment.</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 transition-colors">
                <h3 className="text-xl font-bold mb-4 text-slate-700 dark:text-slate-300">Recommended Modules</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                    {data.recommendations.map((rec, i) => (
                        <div key={i} className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-primary transition cursor-pointer group">
                            <span className="text-xs font-bold text-primary mb-1 block">{rec.type}</span>
                            <h4 className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-primary transition">{rec.title}</h4>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReadinessDashboard;
