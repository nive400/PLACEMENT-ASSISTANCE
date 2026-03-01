import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="pt-20 pb-32 bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-slate-900 dark:to-indigo-950 transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
          AI-Based Placement Readiness & <br />
          <span className="text-primary">Skill Confidence Platform</span>
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
          Empowering engineering students with AI-driven syllabus mapping, 
          real-time skill gap analysis, and personalized improvement roadmaps.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <a href="#features" className="bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-lg transition">
            Check My Readiness
          </a>
          <button className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition">
            How it Works
          </button>
        </div>
        <div className="mt-16 flex justify-center items-center gap-8 grayscale opacity-60 dark:opacity-40">
          <span className="font-bold text-xl dark:text-slate-300">Future of Work</span>
          <span className="font-bold text-xl dark:text-slate-300">AI in Education</span>
          <span className="font-bold text-xl dark:text-slate-300">Skill Assessment</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
