import React from 'react';

const TeamSection = () => {
  const team = [
    { name: 'Member 1', role: 'AI & Backend Development' },
    { name: 'Member 2', role: 'Frontend & UI/UX' },
    { name: 'Member 3', role: 'Research & Testing' }
  ];

  return (
    <section id="team" className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-12">The Team</h2>
        <div className="grid md:grid-cols-3 gap-12">
          {team.map((m, i) => (
            <div key={i} className="group">
              <div className="w-32 h-32 bg-slate-100 rounded-full mx-auto mb-6 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition duration-300">
                <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800">{m.name}</h3>
              <p className="text-primary font-medium">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
