import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Users from './pages/Users';
import Movies from './pages/Movies';
import Stats from './pages/Stats';
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import MoviePage from './pages/MoviePage'
import UserPage from './pages/UserPage'

const PrivateRoute = ({ children }) =>
  localStorage.getItem('token') ? children : <Navigate to="/login" replace />;

function AppRoutes() {
  const navigate = useNavigate();
  const [dark, setDark] = React.useState(() => localStorage.getItem('theme') === 'dark');

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const onLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('display_name');
    localStorage.removeItem('user_id');
    localStorage.removeItem('user_email');
    navigate('/login');
  };

  const pageProps = { dark, setDark, onLogout };

  return (
    <Routes>
      <Route path="/dashboard" element={<PrivateRoute><Dashboard {...pageProps} /></PrivateRoute>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/users" element={<PrivateRoute><Users {...pageProps} /></PrivateRoute>} />
      <Route path="/movies" element={<PrivateRoute><Movies {...pageProps} /></PrivateRoute>} />
      <Route path="/stats" element={<PrivateRoute><Stats {...pageProps} /></PrivateRoute>} />

      <Route path="/movie" element={<PrivateRoute><MoviePage /></PrivateRoute>} />

      <Route path="/user" element={<PrivateRoute><UserPage /></PrivateRoute>} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (<BrowserRouter><AppRoutes /></BrowserRouter>);
}