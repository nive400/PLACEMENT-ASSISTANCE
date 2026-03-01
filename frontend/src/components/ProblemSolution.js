import React from 'react';

const ProblemSolution = () => {
  return (
    <section className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">The Problem</h2>
            <ul className="space-y-4 text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold">✕</span>
                Students lack clarity about their actual job readiness.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold">✕</span>
                No structured mapping between college syllabus and industry needs.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold">✕</span>
                Difficulty identifying specific skill gaps for target roles.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold">✕</span>
                High interview anxiety due to generic preparation.
              </li>
            </ul>
          </div>
          <div className="bg-primary/5 dark:bg-primary/10 p-10 rounded-3xl border border-primary/10 dark:border-primary/20 transition-colors">
            <h2 className="text-3xl font-bold mb-6 text-primary">Our Solution</h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                We propose an AI-driven system that bridges the gap between academics and industry through:
            </p>
            <div className="grid grid-cols-2 gap-4">
                {['Syllabus Mapping', 'Personalized Assessments', 'JD Skill Extraction', 'Adaptive Training'].map((item, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 font-semibold text-slate-800 dark:text-slate-200 text-sm transition-colors">
                        {item}
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
