import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Writing from './pages/Writing';
import Books from './pages/Books';
import About from './pages/About';
import Projects from './pages/Projects';
import Project from './pages/Project';
import Hiking from './pages/Hiking';
import Eagles from './pages/Eagles';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/books" element={<Books />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/project/:id" element={<Project />} />
          <Route path="/hiking" element={<Hiking />} />
          <Route path="/eagles" element={<Eagles />} />
          {/* Old links */}
          <Route path="/thoughts" element={<Navigate to="/writing" replace />} />
          <Route path="/reading" element={<Navigate to="/books" replace />} />
          <Route path="/contact" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
