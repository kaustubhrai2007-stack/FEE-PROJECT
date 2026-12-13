import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import EventCard from '../components/EventCard';
import PageHero from '../components/PageHero';
import { useApp } from '../context/AppContext';
import { EC } from '../data/campusData';
import { dt } from '../utils/helpers';

const TABS = ['Upcoming', 'Past', 'My Events'];

export default function EventsPage() {
  const { events, isReg } = useApp();
  const [searchParams] = useSearchParams();
  const paramCat = searchParams.get('cat');

  const [q, setQ] = useState('');
  const [t, setT] = useState('Upcoming');
  const [c, setC] = useState(EC.includes(paramCat) ? paramCat : 'All');

  useEffect(() => {
    document.title = 'Events — Chitkara Campus Connect';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (EC.includes(paramCat)) {
      setC(paramCat);
    }
  }, [paramCat]);

  const query = q.toLowerCase();
  const filtered = events
    .filter((e) => {
      const p = dt(e.date).past;
      return (
        (t === 'Past' ? p : t === 'My Events' ? isReg(e) : !p) &&
        (c === 'All' || e.cat === c) &&
        (e.t + e.d).toLowerCase().includes(query)
      );
    })
    .sort((a, b) => (a.date > b.date ? 1 : -1));

  return (
    <main id="app">
      <PageHero
        eyebrow="Campus Events"
        title="Never Miss a Moment"
        subtitle="Register for fests, workshops and competitions in one tap."
      />
      <div className="container">
        <div className="search">
          🔍
          <input
            id="q"
            placeholder="Search events…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="tabs">
          {TABS.map((v) => (
            <button key={v} className={t === v ? 'on' : ''} onClick={() => setT(v)}>
              {v}
            </button>
          ))}
        </div>
        <div className="chips">
          {EC.map((v) => (
            <button key={v} className={c === v ? 'on' : ''} onClick={() => setC(v)}>
              {v}
            </button>
          ))}
        </div>
        <p className="count" id="cn">
          Showing <b>{filtered.length}</b> events
        </p>
        <div className="cgrid" id="gr">
          {filtered.length ? (
            filtered.map((ev) => <EventCard key={ev.id} event={ev} />)
          ) : (
            <p className="empty">No events found.</p>
          )}
        </div>
      </div>
    </main>
  );
}
