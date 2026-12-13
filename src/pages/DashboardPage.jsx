import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ClubCard from '../components/ClubCard';
import EventCard from '../components/EventCard';
import PageHero from '../components/PageHero';
import { useApp } from '../context/AppContext';
import { clubOf } from '../utils/helpers';

export default function DashboardPage() {
  const { user, events, needLogin } = useApp();
  const promptedRef = useRef(false);

  useEffect(() => {
    document.title = 'Dashboard — Chitkara Campus Connect';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!user && !promptedRef.current) {
      promptedRef.current = true;
      needLogin();
    }
  }, [user, needLogin]);

  if (!user) {
    return <main id="app" />;
  }

  const myClubs = (user.clubs || []).map((id) => clubOf(id)).filter(Boolean);
  const myEvents = (user.events || [])
    .map((id) => events.find((e) => e.id === id))
    .filter(Boolean);

  return (
    <main id="app">
      <PageHero
        eyebrow="My Space"
        title={`Welcome, ${user.name.split(' ')[0]}`}
        subtitle={`${user.email} · Roll no. ${user.roll || '—'}`}
      />
      <div className="container">
        <h2 className="h2">
          My Clubs <span className="cnt">{myClubs.length}</span>
        </h2>
        <div className="cgrid">
          {myClubs.length ? (
            myClubs.map((club) => <ClubCard key={club.id} club={club} />)
          ) : (
            <div className="emptybox">
              You have not joined any club. <Link to="/clubs">Browse clubs</Link>
            </div>
          )}
        </div>

        <h2 className="h2">
          My Events <span className="cnt">{myEvents.length}</span>
        </h2>
        <div className="cgrid">
          {myEvents.length ? (
            myEvents.map((ev) => <EventCard key={ev.id} event={ev} />)
          ) : (
            <div className="emptybox">
              No registrations yet. <Link to="/events">Find events</Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
