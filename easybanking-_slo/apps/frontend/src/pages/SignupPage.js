// src/pages/SignupPage.js

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api';

const SignupPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await register(email, password);
      if (result.success) {
        alert("Registration successful! Please log in.");
        navigate('/login');
      } else {
        alert(result.message || "Registration failed.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Error signing up.");
    }
  };

  return (
    <div className="signup-box">
      <h1>EasyBanking</h1>
      <h2>Create a New Account</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Sign Up</button>
      </form>
      <div className="login">
        Already have an account? <Link to="/login">Sign in</Link>
      </div>
    </div>
  );
};

export default SignupPage;

