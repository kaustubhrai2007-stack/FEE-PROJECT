import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { bgStyle, clubOf, dt } from '../utils/helpers';

export default function EventCard({ event }) {
  const { isReg, eventTaken, toggleEvent, openTicket } = useApp();
  const x = dt(event.date);
  const c = clubOf(event.club);
  const t = eventTaken(event);
  const full = t >= event.cap;
  const r = isReg(event);

  return (
    <article className="evc">
      <div className="evb" style={bgStyle(c)}>
        <span className="edate">
          <strong>{x.d}</strong>
          {x.m}
        </span>
        <span className="pill">{event.cat}</span>
      </div>
      <div className="evd">
        <h3>{event.t}</h3>
        <p className="em">
          🕒 {event.time} · 📍 {event.v}
        </p>
        <p className="em">
          <Link to={`/club?id=${c.id}`}>{c.n}</Link>
        </p>
        <p className="ed">{event.d}</p>
        <div className="bar">
          <i style={{ width: `${Math.min(100, (t / event.cap) * 100)}%` }}></i>
        </div>
        <p className="em">
          {t}/{event.cap} registered
        </p>
        {x.past ? (
          <button className="btn btn-outline btn-block" disabled>
            Event ended
          </button>
        ) : (
          <>
            {r && (
              <button className="btn btn-primary btn-block" onClick={() => openTicket(event.id)}>
                🎟 View ticket
              </button>
            )}
            <button
              className={`btn ${r ? 'btn-outline' : 'btn-primary'} btn-block`}
              onClick={() => toggleEvent(event.id)}
              disabled={full && !r}
            >
              {r ? 'Cancel registration' : full ? 'Sold out' : 'Register'}
            </button>
          </>
        )}
      </div>
    </article>
  );
}
