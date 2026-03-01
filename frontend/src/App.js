import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import TargetUsers from './components/TargetUsers';
import SyllabusUpload from './components/SyllabusUpload';
import JDAnalysis from './components/JDAnalysis';
import ReadinessDashboard from './components/ReadinessDashboard';
import TechStack from './components/TechStack';
import Impact from './components/Impact';
import TeamSection from './components/TeamSection';
import Login from './components/Login';
import SignUp from './components/SignUp';

const LandingPage = () => (
  <>
    <Hero />
    <ProblemSolution />
    <TargetUsers />
    <section id="features" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Key Features</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <SyllabusUpload />
          <JDAnalysis />
        </div>
      </div>
    </section>
    <ReadinessDashboard />
    <TechStack />
    <Impact />
    <TeamSection />
  </>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </main>
        <footer className="bg-slate-900 text-white py-10 text-center dark:bg-black">
          <p>© 2024 SkillReady AI. Bridging the gap between Academics and Industry.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
