import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <nav className="bg-white dark:bg-slate-800 shadow-sm sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary">
          SkillReady <span className="text-slate-700 dark:text-slate-200">AI</span>
        </Link>
        <div className="hidden md:flex space-x-8 font-medium">
          <Link to="/" className="text-slate-600 dark:text-slate-300 hover:text-primary transition">Home</Link>
          <a href="/#features" className="text-slate-600 dark:text-slate-300 hover:text-primary transition">Features</a>
          <a href="/#dashboard" className="text-slate-600 dark:text-slate-300 hover:text-primary transition">Readiness</a>
          <a href="/#team" className="text-slate-600 dark:text-slate-300 hover:text-primary transition">Team</a>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link to="/login" className="text-slate-600 dark:text-slate-300 font-semibold hover:text-primary transition">
            Login
          </Link>
          <Link to="/signup" className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-primary-dark transition">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
