import React from 'react';

const TechStack = () => {
  const techs = [
    { cat: 'GenAI', items: ['NLP (Text Extraction)', 'LLMs (Question Gen)', 'Adaptive Algorithms'] },
    { cat: 'Frontend', items: ['React.js', 'Tailwind CSS', 'Framer Motion'] },
    { cat: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
    { cat: 'Database', items: ['PostgreSQL', 'User Profiles', 'Performance Data'] }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">System Architecture & Tech Stack</h2>
        <p className="text-slate-600 mb-12 max-w-2xl mx-auto">Leveraging cutting-edge Generative AI to provide personalized career guidance.</p>
        
        <div className="grid md:grid-cols-4 gap-8">
          {techs.map((t, i) => (
            <div key={i} className="text-left">
              <h3 className="font-bold text-primary border-b-2 border-primary/20 pb-2 mb-4 uppercase text-sm tracking-widest">{t.cat}</h3>
              <ul className="space-y-2">
                {t.items.map((item, j) => (
                  <li key={j} className="text-slate-700 font-medium flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-slate-900 rounded-2xl text-white inline-block">
            <h4 className="font-bold mb-4">The Workflow</h4>
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm font-semibold">
                <span>User Upload</span>
                <span className="text-primary-light">→</span>
                <span>AI Processing</span>
                <span className="text-primary-light">→</span>
                <span>Assessment</span>
                <span className="text-primary-light">→</span>
                <span>Readiness Score</span>
                <span className="text-primary-light">→</span>
                <span>Recommendations</span>
            </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
