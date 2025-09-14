import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';

const App = () => {
  const [userEmail, setUserEmail] = useState('');

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage setUserEmail={setUserEmail} />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<DashboardPage userEmail={userEmail} />} />
      </Routes>
    </Router>
  );
};

export default App;

