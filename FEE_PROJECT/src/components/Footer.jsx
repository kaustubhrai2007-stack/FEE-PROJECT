import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <Link to="/#home" className="logo">
            <span className="logo-mark">CC</span>
            <span className="logo-text-group">
              <span className="logo-title">Chitkara</span>
              <span className="logo-subtitle">CAMPUS CONNECT</span>
            </span>
          </Link>
          <p>
            A student-built event and club portal for Chitkara University — built to help every
            student find their scene.
          </p>
        </div>

        <div className="footer-col">
          <h4>Platform</h4>
          <ul>
            <li>
              <Link to="/#home">Home</Link>
            </li>
            <li>
              <Link to="/#events">Events</Link>
            </li>
            <li>
              <Link to="/#clubs">Clubs</Link>
            </li>
            <li>
              <Link to="/#about">About</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Account</h4>
          <ul>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register for a Club</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>University</h4>
          <ul>
            <li>
              <a href="https://www.chitkara.edu.in/" target="_blank" rel="noopener noreferrer">
                Chitkara University
              </a>
            </li>
            <li>
              <a href="https://www.chitkara.edu.in/" target="_blank" rel="noopener noreferrer">
                Academics
              </a>
            </li>
            <li>
              <a href="https://www.chitkara.edu.in/" target="_blank" rel="noopener noreferrer">
                Campus Life
              </a>
            </li>
            <li>
              <a href="https://www.chitkara.edu.in/" target="_blank" rel="noopener noreferrer">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className="footer-bottom">
        © 2026 Chitkara Campus Connect — University Project. Not an official Chitkara University
        product.
      </p>
    </footer>
  );
}
