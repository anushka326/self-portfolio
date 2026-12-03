import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import PortfolioPlayground from './pages/PortfolioPlayground';
import FoodFreshCaseStudy from './pages/FoodFreshCaseStudy';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <Routes>
          <Route path="/" element={<PortfolioPlayground />} />
          <Route path="/home" element={<PortfolioPlayground />} />
          <Route path="/case-study/foodfresh-ai" element={<FoodFreshCaseStudy />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </MotionConfig>
  );
}
