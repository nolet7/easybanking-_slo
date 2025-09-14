const BASE_URL = 'http://192.168.0.175:8000'; // Ì¥Å Change if backend IP/port updates

// Ì¥ê Login user
export async function login(email, password) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || 'Login failed');
  }

  return res.json();
}

// Ì≥ù Register user
export async function register(email, password) {
  const res = await fetch(`${BASE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || 'Registration failed');
  }

  return res.json();
}

// Ì≤∞ Fetch user balance
export async function getBalance(email) {
  const res = await fetch(`${BASE_URL}/balance/${email}`);
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || 'Failed to fetch balance');
  }
  return res.json();
}

// Ì≤∏ Transfer funds between users
export async function transfer(from_email, to_email, amount) {
  const res = await fetch(`${BASE_URL}/transfer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ from_email, to_email, amount }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || 'Transfer failed');
  }

  return res.json();
}

