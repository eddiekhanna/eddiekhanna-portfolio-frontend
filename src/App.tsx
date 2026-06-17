import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Article from './pages/Article';
import Project from './pages/Project';
import Reading from './pages/Reading';
import Hiking from './pages/Hiking';
import Eagles from './pages/Eagles';
import Thoughts from './pages/Thoughts';
import SimpleNavigation from './components/SimpleNavigation';
import SocialIcons from './components/SocialIcons';

function App() {
  return (
    <Router>
      <div className="bg-gradient-to-br from-[#FAF7F3] to-[#F5F2EE] text-gray-800">
        <SimpleNavigation />
        <SocialIcons />
        <main className="relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/article/:id" element={<Article />} />
            <Route path="/project/:id" element={<Project />} />
            <Route path="/reading" element={<Reading />} />
            <Route path="/hiking" element={<Hiking />} />
            <Route path="/eagles" element={<Eagles />} />
            <Route path="/thoughts" element={<Thoughts />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;