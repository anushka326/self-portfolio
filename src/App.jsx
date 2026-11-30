import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PortfolioPlayground from './pages/PortfolioPlayground';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PortfolioPlayground />} />
        <Route path="/home" element={<PortfolioPlayground />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
