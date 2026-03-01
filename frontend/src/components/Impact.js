import React from 'react';

const Impact = () => {
  const points = [
    'Improves student placement readiness',
    'Reduces interview anxiety',
    'Increases selection probability',
    'Provides measurable skill growth',
    'Helps colleges improve placement stats'
  ];

  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Expected Impact</h2>
            <p className="text-primary-light text-lg mb-8">Our platform doesn't just evaluate; it transforms the way students prepare for their careers.</p>
            <div className="space-y-4">
                {points.map((p, i) => (
                    <div key={i} className="flex items-center gap-4 text-xl">
                        <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">✓</div>
                        {p}
                    </div>
                ))}
            </div>
          </div>
          <div className="bg-white/10 p-10 rounded-3xl backdrop-blur-sm border border-white/20">
            <h3 className="text-2xl font-bold mb-4">Scalability</h3>
            <p className="text-primary-light mb-6 font-medium">Ready to be deployed across various sectors:</p>
            <div className="grid grid-cols-1 gap-4">
                {['Universities & Colleges', 'EdTech Platforms', 'Corporate Training Programs'].map((s, i) => (
                    <div key={i} className="bg-white/20 p-4 rounded-xl font-bold">
                        {s}
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
