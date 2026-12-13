import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function RegisterPage() {
  const { clubs, registerUser } = useApp();
  const [searchParams] = useSearchParams();
  const preselectedClub = searchParams.get('club') || '';

  const [fullname, setFullname] = useState('');
  const [roll, setRoll] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [club, setClub] = useState(preselectedClub);
  const [year, setYear] = useState('');
  const [pw, setPw] = useState('');
  const [reason, setReason] = useState('');
  const [terms, setTerms] = useState(false);

  useEffect(() => {
    document.title = 'Register for a Club — Chitkara Campus Connect';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (preselectedClub) setClub(preselectedClub);
  }, [preselectedClub]);

  const rawNext = searchParams.get('next') || '/dashboard';
  const next = rawNext.startsWith('/') ? rawNext : '/' + rawNext;

  const handleSubmit = (e) => {
    e.preventDefault();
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

        <form className="auth-form" onSubmit={handleSubmit}>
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
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
              />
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
                value={roll}
                onChange={(e) => setRoll(e.target.value)}
              />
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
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
                pattern="[0-9]{10}"
                title="Enter a 10-digit phone number"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div>
              <label className="field-label" htmlFor="club">
                Select Club *
              </label>
              <select
                id="club"
                name="club"
                required
                value={club}
                onChange={(e) => setClub(e.target.value)}
              >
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
            </div>
            <div>
              <label className="field-label" htmlFor="year">
                Year of Study *
              </label>
              <select
                id="year"
                name="year"
                required
                value={year}
                onChange={(e) => setYear(e.target.value)}
              >
                <option value="" disabled>
                  Choose your year
                </option>
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
              </select>
            </div>
          </div>

          <label className="field-label" htmlFor="pw">
            Create Password *
          </label>
          <input
            type="password"
            id="pw"
            placeholder="At least 6 characters"
            minLength={6}
            required
            value={pw}
            onChange={(e) => setPw(e.target.value)}
          />

          <label className="field-label" htmlFor="reason">
            Why do you want to join?
          </label>
          <textarea
            id="reason"
            name="reason"
            rows="3"
            placeholder="A couple of lines about why this club interests you (optional)"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          ></textarea>

          <label className="checkbox-field checkbox-field-terms">
            <input
              type="checkbox"
              name="terms"
              required
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
            />
            <span className="checkbox-box"></span>
            I agree to the club&apos;s code of conduct and meeting attendance policy *
          </label>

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
