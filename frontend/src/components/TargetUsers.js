import React from 'react';

const TargetUsers = () => {
  const users = [
    { title: 'Engineering Students', desc: 'Pre-final and final year students preparing for placements.' },
    { title: 'Fresh Graduates', desc: 'Seeking entry-level roles and needing skill validation.' },
    { title: 'Placement Cells', desc: 'Tracking student readiness and improving college stats.' },
    { title: 'Skill Institutions', desc: 'EdTech platforms looking for adaptive assessment tools.' }
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Who is it for?</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {users.map((user, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center text-primary font-bold mb-4">
                {i + 1}
              </div>
              <h3 className="font-bold text-lg mb-2 text-slate-800 dark:text-white">{user.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{user.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetUsers;
