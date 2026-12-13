import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { user, logout } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const path = location.pathname.replace('.html', '') || '/';
  const activePage = path === '/' || path === '/index' ? 'index' : path.replace('/', '');

  const links = [
    { to: '/', label: 'Home', key: 'index' },
    { to: '/clubs', label: 'Clubs', key: 'clubs' },
    { to: '/events', label: 'Events', key: 'events' },
    { to: '/#about', label: 'About', key: 'about' },
  ];

  if (user) {
    links.push({ to: '/dashboard', label: 'My Space', key: 'dashboard' });
  }
  if (user && ['admin', 'leader'].includes(user.role)) {
    links.push({ to: '/admin', label: 'Admin', key: 'admin' });
  }

  const handleNavClick = (e, to) => {
    setMenuOpen(false);
    if (to === '/#about') {
      e.preventDefault();
      if (activePage === 'index') {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/#about');
      }
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-mark">CC</span>
          <span className="logo-text-group">
            <span className="logo-title">Chitkara</span>
            <span className="logo-subtitle">CAMPUS CONNECT</span>
          </span>
        </Link>

        <nav className={`menu${menuOpen ? ' open' : ''}`} id="menu">
          {links.map((l) => (
            <Link
              key={l.key}
              to={l.to}
              className={activePage === l.key ? 'on' : ''}
              onClick={(e) => handleNavClick(e, l.to)}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <span className="hi">Hi, {user.name.split(' ')[0]}</span>
              <button className="btn btn-primary" id="lo" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline" to="/login">
                ⇥ Login
              </Link>
              <Link className="btn btn-primary" to="/register">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          className="burger"
          id="bg"
          aria-label="Menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
