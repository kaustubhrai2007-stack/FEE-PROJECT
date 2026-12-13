import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CLUBS, SCH } from '../data/campusData';
import { useApp } from '../context/AppContext';
import { dt, grad, recommend } from '../utils/helpers';

export default function ClubFinderModal() {
  const { finderOpen, setFinderOpen, events, isJoined, toggleClub } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const location = useLocation();

  const path = location.pathname.replace('.html', '');
  const isAuthPage = path === '/login' || path === '/register';

  useEffect(() => {
    if (finderOpen) {
      inputRef.current?.focus();
    }
  }, [finderOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setFinderOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [setFinderOpen]);

  if (isAuthPage) return null;

  const trimmed = query.trim();
  let matches = trimmed ? recommend(trimmed) : [];
  const fallback = Boolean(trimmed && !matches.length);
  if (fallback) {
    matches = CLUBS.slice()
      .sort((a, b) => b.m - a.m)
      .slice(0, 3)
      .map((c) => ({ c, hit: [], s: 0 }));
  }

  return (
    <>
      <button id="fb" onClick={() => setFinderOpen(true)}>
        ✨ Find my club
      </button>
      <div
        id="fm"
        className={finderOpen ? 'show' : ''}
        onClick={(e) => {
          if (e.target.id === 'fm') setFinderOpen(false);
        }}
      >
        <div className="fbox">
          <button className="fx" id="fx" onClick={() => setFinderOpen(false)}>
            ✕
          </button>
          <h3>Find the right club for you</h3>
          <p>Tell us your stream, course or interests and we&apos;ll suggest clubs that fit.</p>
          <input
            id="fi"
            ref={inputRef}
            placeholder="e.g. B.Tech CSE, coding, startups, music…"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="fch">
            {SCH.map(([label, terms]) => (
              <button
                key={label}
                type="button"
                onClick={() => setQuery((prev) => (prev ? `${prev}, ${terms}` : terms))}
              >
                {label}
              </button>
            ))}
          </div>
          <div id="fr">
            {!trimmed ? (
              <p className="fh">Start typing or tap a chip above 👆</p>
            ) : (
              <>
                <p className="fh">
                  {fallback
                    ? 'No exact match. Here are our most popular clubs:'
                    : 'Top matches for you'}
                </p>
                {matches.map(({ c, hit, s }) => {
                  const ev = events
                    .filter((e) => e.club === c.id && !dt(e.date).past)
                    .sort((a, b) => (a.date > b.date ? 1 : -1))[0];
                  const joined = isJoined(c);
                  return (
                    <div className="fres" key={c.id}>
                      <span className="fic" style={{ background: grad(c.h) }}>
                        {c.i}
                      </span>
                      <div className="fin">
                        <b>{c.n}</b>
                        {!fallback && (
                          <span className="fp">{Math.min(98, 50 + s * 16)}% match</span>
                        )}
                        <small>
                          {hit.length ? 'Matches: ' + hit.join(', ') : `${c.cat} · ${c.meet}`}
                        </small>
                        {ev && (
                          <small>
                            📅 Next: {ev.t} ({dt(ev.date).d} {dt(ev.date).m})
                          </small>
                        )}
                        <div className="fa">
                          <Link to={`/club?id=${c.id}`} onClick={() => setFinderOpen(false)}>
                            View club →
                          </Link>
                          <button type="button" onClick={() => toggleClub(c.id)}>
                            {joined ? '✓ Joined' : 'Join'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
