import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import EventCard from '../components/EventCard';
import Footer from '../components/Footer';
import Testimonials from '../components/Testimonials';
import { useApp } from '../context/AppContext';
import { HOME_CATEGORIES, HOME_CLUB_MODALS } from '../data/campusData';
import { dt } from '../utils/helpers';

export default function HomePage() {
  const { clubs, events } = useApp();
  const [activeModal, setActiveModal] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.title = 'Chitkara Campus Connect';
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  const upcomingEvents = useMemo(
    () => events.filter((e) => !dt(e.date).past).sort((a, b) => (a.date > b.date ? 1 : -1)),
    [events],
  );
  const totalMembers = clubs.reduce((sum, c) => sum + c.m, 0);

  const handleCategoryClick = (title) => {
    const mapped =
      { Workshops: 'Workshop', Competitions: 'Competition', Music: 'Cultural' }[title] || title;
    navigate(`/events?cat=${encodeURIComponent(mapped)}`);
  };

  return (
    <>
      <div id="preloader">
        <div className="preloader-logo">
          <span className="logo-mark">CC</span>
          <span className="logo-text-group">
            <span className="logo-title">Chitkara</span>
            <span className="logo-subtitle">CAMPUS CONNECT</span>
          </span>
        </div>
        <div className="preloader-bar-track">
          <div className="preloader-bar-fill"></div>
        </div>
        <span className="preloader-text">Loading campus connect…</span>
      </div>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow glow-1"></div>
          <div className="hero-glow glow-2"></div>

          <div className="container hero-inner">
            <div className="hero-content">
              <span className="hero-badge">
                <span className="pulse-dot"></span>
                {` ${upcomingEvents.length} upcoming events`}
              </span>

              <h1>
                Your campus,
                <br />
                wide awake.
              </h1>

              <p className="hero-text">
                One place for every fest, club and workshop at Chitkara University — find your
                people, claim your seat, and stop missing out.
              </p>

              <div className="hero-buttons">
                <Link to="/events" className="btn btn-primary">
                  Explore Events
                </Link>
                <Link to="/clubs" className="btn btn-ghost">
                  Browse Clubs →
                </Link>
              </div>

              <div className="hero-stats">
                <div>
                  <strong>{clubs.length}</strong>
                  <span>Clubs</span>
                </div>
                <div>
                  <strong>{events.length}</strong>
                  <span>Events</span>
                </div>
                <div>
                  <strong>{totalMembers}</strong>
                  <span>Members</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="stack-card stack-card-back"></div>
              <div className="stack-card stack-card-mid"></div>

              <div className="stack-card stack-card-front">
                <div className="event-preview-tag">Happening now</div>
                <h3>Chitkara HackFest 2026</h3>
                <p className="preview-meta">📍 Innovation Lab · 24 Oct</p>
                <div className="preview-avatars">
                  <span className="avatar a1"></span>
                  <span className="avatar a2"></span>
                  <span className="avatar a3"></span>
                  <span className="avatar-count">+240</span>
                </div>
              </div>

              <div className="mini-badge mini-badge-1">🎤 DJ Night · Fri</div>
              <div className="mini-badge mini-badge-2">🏆 Sports Meet · 12 Oct</div>
            </div>
          </div>
        </section>

        {/* ===== EXPLORE EVENTS (CATEGORIES) ===== */}
        <section className="section" id="events">
          <div className="container">
            <span className="eyebrow">Browse by category</span>
            <h2 className="section-title">Explore Events</h2>
            <p className="section-subtitle">Every kind of campus energy, sorted for you</p>

            <div className="category-grid">
              {HOME_CATEGORIES.map((cat) => (
                <article
                  key={cat.title}
                  className={`category-card ${cat.catClass}`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleCategoryClick(cat.title)}
                >
                  <span className="category-icon">{cat.icon}</span>
                  <h3>{cat.title}</h3>
                  <p>{cat.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== UPCOMING EVENTS ===== */}
        <section className="section section-alt">
          <div className="container">
            <span className="eyebrow">Don&apos;t miss out</span>
            <h2 className="section-title">What&apos;s happening on campus</h2>
            <p className="section-subtitle">The most-watched events this month</p>

            <div className="event-grid">
              {upcomingEvents.slice(0, 4).map((ev) => (
                <EventCard key={ev.id} event={ev} />
              ))}
            </div>
          </div>
        </section>

        {/* ===== STUDENT CLUBS ===== */}
        <section className="section" id="clubs">
          <div className="container">
            <span className="eyebrow">{clubs.length} communities</span>
            <h2 className="section-title">Find your community</h2>
            <p className="section-subtitle">
              Tap any club to see meeting times, location and how to join
            </p>

            {HOME_CLUB_MODALS.map((m) => (
              <React.Fragment key={m.id}>
                <input
                  type="checkbox"
                  id={`modal-${m.id}`}
                  className="modal-toggle"
                  checked={activeModal === m.id}
                  onChange={(e) => setActiveModal(e.target.checked ? m.id : null)}
                />
                <div className="modal-overlay">
                  <label
                    htmlFor={`modal-${m.id}`}
                    className="modal-backdrop"
                    onClick={() => setActiveModal(null)}
                  ></label>
                  <div className="modal-box">
                    <label
                      htmlFor={`modal-${m.id}`}
                      className="modal-close"
                      onClick={() => setActiveModal(null)}
                    >
                      ✕
                    </label>
                    <span className="club-icon">{m.icon}</span>
                    <span className="modal-tag">{m.tag}</span>
                    <h3>{m.name}</h3>
                    <p>{m.desc}</p>
                    <ul className="modal-facts">
                      <li>🗓️ {m.meets}</li>
                      <li>📍 {m.place}</li>
                      <li>👥 {m.members}</li>
                    </ul>
                    <Link to="/clubs" className="btn btn-primary btn-block">
                      See all clubs
                    </Link>
                  </div>
                </div>
              </React.Fragment>
            ))}

            {/* The visible grid of clickable club cards */}
            <div className="club-grid">
              {HOME_CLUB_MODALS.map((m) => (
                <label
                  key={m.id}
                  htmlFor={`modal-${m.id}`}
                  className="club-card"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveModal(m.id);
                    }
                  }}
                >
                  <span className="club-icon">{m.icon}</span>
                  <h3>{m.name}</h3>
                  <p className="club-tag">{m.tag}</p>
                  <span className="club-view">View details →</span>
                </label>
              ))}

              <Link to="/clubs" className="club-card club-card-more">
                <span className="club-icon">✨</span>
                <h3>View all {clubs.length} clubs</h3>
                <p className="club-tag">Search by stream &amp; interest</p>
              </Link>
            </div>
          </div>
        </section>

        {/* ===== WHY PARTICIPATE ===== */}
        <section className="section section-alt" id="about">
          <div className="container">
            <span className="eyebrow">Why bother</span>
            <h2 className="section-title">More than just college events</h2>

            <div className="benefit-grid">
              <div className="benefit-item">
                <span className="benefit-number">01</span>
                <h3>Build Connections</h3>
                <p>Meet like-minded students and grow a network that outlasts college.</p>
              </div>
              <div className="benefit-item">
                <span className="benefit-number">02</span>
                <h3>Develop Leadership</h3>
                <p>Run events, lead teams, and learn what a resume can&apos;t teach.</p>
              </div>
              <div className="benefit-item">
                <span className="benefit-number">03</span>
                <h3>Learn New Skills</h3>
                <p>Pick up skills in workshops that classrooms rarely cover.</p>
              </div>
              <div className="benefit-item">
                <span className="benefit-number">04</span>
                <h3>Create Memories</h3>
                <p>The stories you&apos;ll actually tell later start here.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FINAL CTA ===== */}
        <section className="cta">
          <div className="cta-glow"></div>
          <div className="container cta-inner">
            <h2>Your next campus experience starts here.</h2>
            <p>Discover events, join clubs, and become part of what makes Chitkara loud.</p>
            <div className="cta-buttons">
              <Link to="/events" className="btn btn-primary">
                Explore Events
              </Link>
              <Link to="/register" className="btn btn-outline btn-light">
                Join the Community
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Testimonials />
      <Footer />
    </>
  );
}
