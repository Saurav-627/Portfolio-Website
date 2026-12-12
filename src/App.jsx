import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import CommandPalette from './components/ui/CommandPalette';
import ScrollToTop from './components/features/ScrollToTop';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen transition-colors duration-300 bg-[var(--bg-main)] text-[var(--text-main)] relative flex flex-col">
            {/* Floating Command Center Activator */}
            <CommandPalette />

            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;