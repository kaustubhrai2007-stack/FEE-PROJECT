import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { validateLogin } from '../utils/validators';

export default function LoginPage() {
  const { loginUser } = useApp();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const errors = validateLogin({ identifier: email, password });

  useEffect(() => {
    document.title = 'Login — Chitkara Campus Connect';
    window.scrollTo(0, 0);
  }, []);

  const rawNext = searchParams.get('next') || '/dashboard';
  const next = rawNext.startsWith('/') ? rawNext : '/' + rawNext;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;
    loginUser(email, password, next);
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <span className="eyebrow">Welcome back</span>
        <h1 className="auth-title">Sign in to your account</h1>
        <p className="auth-subtitle">Access your saved events and club memberships.</p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label className="field-label" htmlFor="email">
            Email or Username
          </label>
          <input
            type="text"
            id="email"
            name="email"
            placeholder="you@chitkara.edu.in"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {submitted && errors.identifier && (
            <small className="field-error" role="alert">
              {errors.identifier}
            </small>
          )}

          <label className="field-label" htmlFor="password">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            minLength={6}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {submitted && errors.password && (
            <small className="field-error" role="alert">
              {errors.password}
            </small>
          )}

          <div className="form-row-between">
            <label className="checkbox-field">
              <input
                type="checkbox"
                name="remember"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span className="checkbox-box"></span>
              Remember me
            </label>
            <a href="#forgot" className="inline-link" onClick={(e) => e.preventDefault()}>
              Forgot password?
            </a>
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Sign In
          </button>
        </form>

        <p className="auth-switch">
          New to Campus Connect? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </main>
  );
}
