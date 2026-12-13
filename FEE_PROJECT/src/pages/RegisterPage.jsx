import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { validateRegister } from '../utils/validators';

export default function RegisterPage() {
  const { clubs, registerUser } = useApp();
  const [searchParams] = useSearchParams();
  const preselectedClub = searchParams.get('club') || '';

  const [values, setValues] = useState({
    fullname: '',
    roll: '',
    email: '',
    phone: '',
    club: preselectedClub,
    year: '',
    pw: '',
    reason: '',
    terms: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const errors = validateRegister(values);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }));
  };
  const showError = (f) =>
    submitted && errors[f] ? (
      <small className="field-error" role="alert">
        {errors[f]}
      </small>
    ) : null;

  useEffect(() => {
    document.title = 'Register for a Club — Chitkara Campus Connect';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (preselectedClub) setValues((v) => ({ ...v, club: preselectedClub }));
  }, [preselectedClub]);

  const rawNext = searchParams.get('next') || '/dashboard';
  const next = rawNext.startsWith('/') ? rawNext : '/' + rawNext;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;
    const { fullname, email, roll, pw, club, year, reason } = values;
    registerUser({ fullname, email, roll, pw, club, year, reason }, next);
  };

  return (
    <main className="auth-page">
      <div className="auth-card auth-card-wide">
        <span className="eyebrow">Join a club</span>
        <h1 className="auth-title">Create your account</h1>
        <p className="auth-subtitle">
          Pick a club and tell us a bit about yourself. All fields marked * are required.
        </p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid-2">
            <div>
              <label className="field-label" htmlFor="fullname">
                Full Name *
              </label>
              <input
                type="text"
                id="fullname"
                name="fullname"
                placeholder="Your full name"
                required
                value={values.fullname}
                onChange={handleChange}
              />
              {showError('fullname')}
            </div>
            <div>
              <label className="field-label" htmlFor="roll">
                University Roll No. *
              </label>
              <input
                type="text"
                id="roll"
                name="roll"
                placeholder="e.g. 2410XXXXXX"
                required
                value={values.roll}
                onChange={handleChange}
              />
              {showError('roll')}
            </div>
          </div>

          <div className="form-grid-2">
            <div>
              <label className="field-label" htmlFor="email">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@chitkara.edu.in"
                required
                value={values.email}
                onChange={handleChange}
              />
              {showError('email')}
            </div>
            <div>
              <label className="field-label" htmlFor="phone">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="10-digit mobile number"
                required
                value={values.phone}
                onChange={handleChange}
              />
              {showError('phone')}
            </div>
          </div>

          <div className="form-grid-2">
            <div>
              <label className="field-label" htmlFor="club">
                Select Club *
              </label>
              <select id="club" name="club" required value={values.club} onChange={handleChange}>
                <option value="" disabled>
                  Choose a club
                </option>
                {clubs.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.n}
                  </option>
                ))}
                <option value="none">Other / Not sure yet</option>
              </select>
              {showError('club')}
            </div>
            <div>
              <label className="field-label" htmlFor="year">
                Year of Study *
              </label>
              <select id="year" name="year" required value={values.year} onChange={handleChange}>
                <option value="" disabled>
                  Choose your year
                </option>
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
              </select>
              {showError('year')}
            </div>
          </div>

          <label className="field-label" htmlFor="pw">
            Create Password *
          </label>
          <input
            type="password"
            id="pw"
            name="pw"
            placeholder="At least 6 characters"
            minLength={6}
            required
            value={values.pw}
            onChange={handleChange}
          />
          {showError('pw')}

          <label className="field-label" htmlFor="reason">
            Why do you want to join?
          </label>
          <textarea
            id="reason"
            name="reason"
            rows="3"
            placeholder="A couple of lines about why this club interests you (optional)"
            value={values.reason}
            onChange={handleChange}
          ></textarea>

          <label className="checkbox-field checkbox-field-terms">
            <input
              type="checkbox"
              name="terms"
              required
              checked={values.terms}
              onChange={handleChange}
            />
            <span className="checkbox-box"></span>I agree to the club&apos;s code of conduct and
            meeting attendance policy *
          </label>
          {showError('terms')}

          <button type="submit" className="btn btn-primary btn-block">
            Create Account &amp; Register
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </main>
  );
}
