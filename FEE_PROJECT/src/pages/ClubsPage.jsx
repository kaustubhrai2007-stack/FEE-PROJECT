import React, { useEffect, useMemo, useState } from 'react';
import ClubCard from '../components/ClubCard';
import PageHero from '../components/PageHero';
import { useApp } from '../context/AppContext';
import { CATS } from '../data/campusData';
import useDebounce from '../hooks/useDebounce';

const BODIES = ['All', 'OSL', 'OSA', 'NSS'];

export default function ClubsPage() {
  const { clubs } = useApp();
  const [q, setQ] = useState('');
  const [b, setB] = useState('All');
  const [c, setC] = useState('All');

  useEffect(() => {
    document.title = 'Clubs — Chitkara Campus Connect';
    window.scrollTo(0, 0);
  }, []);

  const query = useDebounce(q, 300).toLowerCase();
  const filtered = useMemo(
    () =>
      clubs.filter(
        (club) =>
          (b === 'All' || club.b === b) &&
          (c === 'All' || club.cat === c) &&
          (club.n + club.d).toLowerCase().includes(query),
      ),
    [clubs, b, c, query],
  );

  return (
    <main id="app">
      <PageHero
        eyebrow="Student Clubs"
        title="Find Your Community"
        subtitle={`Explore ${clubs.length}+ active clubs across sports, arts, academics, and more.`}
      />
      <div className="container">
        <div className="search">
          🔍
          <input
            id="q"
            placeholder="Search clubs by name or description…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="tabs">
          {BODIES.map((v) => (
            <button key={v} className={b === v ? 'on' : ''} onClick={() => setB(v)}>
              {v}
            </button>
          ))}
        </div>
        <div className="chips">
          {CATS.map((v) => (
            <button key={v} className={c === v ? 'on' : ''} onClick={() => setC(v)}>
              {v}
            </button>
          ))}
        </div>
        <p className="count" id="cn">
          Showing <b>{filtered.length}</b> of <b>{clubs.length}</b> clubs
        </p>
        <div className="cgrid" id="gr">
          {filtered.length ? (
            filtered.map((club) => <ClubCard key={club.id} club={club} />)
          ) : (
            <p className="empty">No clubs match your search.</p>
          )}
        </div>
      </div>
    </main>
  );
}
