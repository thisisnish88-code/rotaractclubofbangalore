import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Home from '../pages/Home';
import About from '../pages/About';
import Projects from '../pages/Projects';
import Events from '../pages/Events';
import Newsletter from '../pages/Newsletter';
import JoinUs from '../pages/JoinUs';
import CosmicBackground from './CosmicBackground';
import Footer from './Footer';

const RouterContent: React.FC = () => {
  const location = useLocation();
  
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  
  return (
    <div className="App">
      <CosmicBackground />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/events" element={<Events />} />
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/join" element={<JoinUs />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
};

const AppRouter: React.FC = () => {
  return (
    <Router>
      <RouterContent />
    </Router>
  );
};

export default AppRouter;