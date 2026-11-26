import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Writing from './pages/Writing';
import Piece from './pages/Piece';
import Books from './pages/Books';
import About from './pages/About';
// Hidden for now: pages/Projects.tsx, pages/Project.tsx, pages/Hiking.tsx and
// pages/Eagles.tsx. To show one again, import it here and add its <Route>:
// /projects, /project/:id, /hiking, /eagles.

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/writing/:slug" element={<Piece />} />
          <Route path="/reading" element={<Books />} />
          <Route path="/working" element={<About />} />
          {/* Old links */}
          <Route path="/thoughts" element={<Navigate to="/writing" replace />} />
          <Route path="/books" element={<Navigate to="/reading" replace />} />
          <Route path="/about" element={<Navigate to="/working" replace />} />
          <Route path="/contact" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
