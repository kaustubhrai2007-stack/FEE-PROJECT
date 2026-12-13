import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import EventCard from '../components/EventCard';
import { useApp } from '../context/AppContext';
import { CORE, LOGO } from '../data/campusData';
import { bgStyle, clubOf, dt } from '../utils/helpers';

export default function ClubDetailPage() {
  const { events, isJoined, clubMembers, toggleClub } = useApp();
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const c = clubOf(id);

  const [more, setMore] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMore(false);
    if (c) {
      document.title = `${c.n} — Chitkara Campus Connect`;
    } else {
      document.title = 'Club — Chitkara Campus Connect';
    }
  }, [c]);

  if (!c) {
    return (
      <main id="app">
        <p className="empty" style={{ padding: '120px 0' }}>
          Club not found. <Link to="/clubs">Back to clubs</Link>
        </p>
      </main>
    );
  }

  const m = clubMembers(c);
  const j = isJoined(c);
  const up = events.filter((e) => e.club === c.id && !dt(e.date).past);
  const pe = events.filter((e) => e.club === c.id && dt(e.date).past).length || c.pe;
  const full = m >= c.cap && !j;
  const txt =
    c.d +
    (c.d.length < 200
      ? ' Everyone is welcome, whatever your experience level. Come along to a session and see if it fits.'
      : '');

  return (
    <main id="app">
      <section className="chero" style={bgStyle(c, 1)}>
        <div className="container">
          <Link to="/clubs" className="back">
            ← All Clubs
          </Link>
          <div className="chrow">
            <div className="clogo">{LOGO[c.id] ? <img src={LOGO[c.id]} alt="" /> : c.i}</div>
            <div>
              <span className="pill">{c.cat}</span> <span className="pill ol">{c.b}</span>
              <h1>{c.n}</h1>
              <p>
                👥 {m} / {c.cap} members
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container cwrap">
        <div>
          <h2 className="h2">About the Club</h2>
          <div className={`about ${more ? '' : 'clamp'}`}>{txt}</div>
          <button className="lnk" id="mo" onClick={() => setMore((prev) => !prev)}>
            {more ? 'Show less ↑' : 'Show more ↓'}
          </button>

          <h2 className="h2">
            Core Members <span className="cnt">4</span>
          </h2>
          <div className="mgrid">
            {CORE.map((p, i) => (
              <div className="mem" key={p[0]}>
                <span className={`av av${i}`}>
                  {p[0]
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </span>
                <div>
                  <b>{p[0]}</b>
                  <small>{p[1]}</small>
                  <em>Core Member</em>
                </div>
              </div>
            ))}
          </div>

          <h2 className="h2">Upcoming Events</h2>
          {up.length ? (
            <div className="cgrid two">
              {up.map((ev) => (
                <EventCard key={ev.id} event={ev} />
              ))}
            </div>
          ) : (
            <div className="emptybox">📅 No upcoming events yet. Check back soon.</div>
          )}
        </div>

        <aside>
          <div className="side">
            <h4>Club Info</h4>
            <p className="row">
              👥{' '}
              <span>
                <small>MEMBERS</small>
                {m} / {c.cap}
              </span>
            </p>
            <p className="row">
              🗓️{' '}
              <span>
                <small>MEETS</small>
                {c.meet}
              </span>
            </p>
            <p className="row">
              📍{' '}
              <span>
                <small>LOCATION</small>
                {c.place}
              </span>
            </p>
            <div className="bar">
              <i style={{ width: `${(m / c.cap) * 100}%` }}></i>
            </div>
            <button
              className={`btn ${j ? 'btn-outline' : 'btn-primary'} btn-block`}
              onClick={() => toggleClub(c.id)}
              disabled={full}
            >
              {j ? '✓ Joined · Leave club' : full ? 'Club is full' : 'Join this club'}
            </button>
            <h4>Club Leader</h4>
            <div className="lead">
              <span className="av av1">
                {c.lead
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2)}
              </span>
              <b>{c.lead}</b>
            </div>
          </div>

          <div className="side">
            <h4>Statistics</h4>
            <div className="stats">
              <div>
                <strong>{m}</strong>Members
              </div>
              <div>
                <strong>{pe}</strong>Past Events
              </div>
            </div>
          </div>

          <div className="side">
            <h4>Find us online</h4>
            <a
              className="ig"
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ◎
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
