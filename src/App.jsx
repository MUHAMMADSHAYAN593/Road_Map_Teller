import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import RoadmapDetail from './pages/RoadmapDetail';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="relative z-10">
          <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              PathFinder
            </h1>
            <a href="https://github.com/muham" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
              GitHub
            </a>
          </nav>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/roadmap/:id" element={<RoadmapDetail />} />
          </Routes>

          <footer className="py-10 text-center text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} PathFinder. Built for Data Enthusiasts.</p>
          </footer>
        </div>
      </div>
    </Router>
  );
}

export default App;
