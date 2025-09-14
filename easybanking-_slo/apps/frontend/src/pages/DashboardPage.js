import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getBalance, transfer } from '../api';
import './DashboardPage.css';

const DashboardPage = ({ userEmail }) => {
  const navigate = useNavigate();
  const [balance, setBalance] = useState(null);
  const [toEmail, setToEmail] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    if (!userEmail) {
      navigate('/');
    } else {
      loadBalance();
    }
  }, [userEmail]);

  const loadBalance = async () => {
    try {
      const res = await getBalance(userEmail);
      setBalance(res.balance);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleTransfer = async e => {
    e.preventDefault();
    try {
      await transfer(userEmail, toEmail, parseFloat(amount));
      alert('Transfer successful!');
      loadBalance();
      setToEmail('');
      setAmount('');
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <h1>Welcome, {userEmail}</h1>

      <div className="card">
        <h3>Current Balance</h3>
        <p>{balance !== null ? `$${balance.toFixed(2)}` : 'Loading...'}</p>
      </div>

      <div className="card">
        <h3>Transfer Funds</h3>
        <form onSubmit={handleTransfer}>
          <input
            type="email"
            placeholder="Recipient Email"
            value={toEmail}
            onChange={e => setToEmail(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            required
          />
          <button type="submit">Transfer</button>
        </form>
      </div>

      <div className="card">
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default DashboardPage;

