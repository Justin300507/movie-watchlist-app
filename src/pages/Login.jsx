import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';
import { CheckSquare } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', response.data.access_token);
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white/80 dark:bg-slate-800/70 backdrop-blur-xl rounded-xl p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Sign in to Movie Watchlist App</h1>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring focus:ring-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 block w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring focus:ring-indigo-500"
            />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-indigo-500 to-violet-500 hover:opacity-90 text-white font-semibold py-2 rounded-md shadow-lg shadow-indigo-500/25 transition-all duration-200">
            <CheckSquare className="inline-block mr-2" /> Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;