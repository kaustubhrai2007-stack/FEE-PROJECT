import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useApp } from '../context/AppContext';
import { EC } from '../data/campusData';
import { clubOf } from '../utils/helpers';

export default function AdminPage() {
  const { user, clubs, events, users, addCustomEvent, deleteCustomEvent } = useApp();

  const cl =
    user && ['admin', 'leader'].includes(user.role)
      ? user.role === 'admin'
        ? clubs
        : clubs.filter((c) => c.id === user.club)
      : [];

  const [title, setTitle] = useState('');
  const [clubId, setClubId] = useState(() => cl[0]?.id || '');
  const [cat, setCat] = useState(EC[1]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [venue, setVenue] = useState('');
  const [cap, setCap] = useState(100);
  const [desc, setDesc] = useState('');

  useEffect(() => {
    document.title = 'Admin — Chitkara Campus Connect';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (cl.length && !cl.some((c) => c.id === clubId)) {
      setClubId(cl[0].id);
    }
  }, [cl, clubId]);

  if (!user || !['admin', 'leader'].includes(user.role)) {
    return (
      <main id="app">
        <PageHero
          eyebrow="Restricted"
          title="Admin Panel"
          subtitle="Sign in with an admin or club-leader account."
        />
        <div className="container">
          <div className="emptybox" style={{ margin: '40px 0' }}>
            Demo: <b>admin@chitkara.edu.in / admin123</b> or{' '}
            <b>leader@chitkara.edu.in / leader123</b>.{' '}
            <Link to="/login?next=/admin">Login</Link>
          </div>
        </div>
      </main>
    );
  }

  const ids = cl.map((c) => c.id);
  const ev = events
    .filter((e) => ids.includes(e.club))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const mem = users.filter((x) => x.clubs.some((i) => ids.includes(i)));
  const regs = users.reduce(
    (n, x) => n + x.events.filter((i) => ev.some((e) => e.id === i)).length,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const [H, M] = time.split(':');
    const hour = Number(H);
    const newEvent = {
      id: 'c' + Date.now(),
      t: title,
      cat,
      date,
      time: `${hour % 12 || 12}:${M} ${hour < 12 ? 'AM' : 'PM'}`,
      v: venue,
      club: clubId || cl[0].id,
      cap: +cap,
      n: 0,
      d: desc || 'Join us for this event.',
      custom: 1,
    };
    addCustomEvent(newEvent);
    setTitle('');
    setDate('');
    setTime('');
    setVenue('');
    setCap(100);
    setDesc('');
  };

  return (
    <main id="app">
      <PageHero
        eyebrow={user.role === 'admin' ? 'Admin panel' : 'Club leader panel'}
        title="Manage Events"
        subtitle={`Signed in as ${user.name}. ${
          user.role === 'admin'
            ? 'You can manage every club.'
            : 'You manage ' + (cl[0]?.n || '') + '.'
        }`}
      />
      <div className="container">
        <div className="astats">
          <div>
            <strong>{cl.length}</strong>Clubs
          </div>
          <div>
            <strong>{ev.length}</strong>Events
          </div>
          <div>
            <strong>{mem.length}</strong>Members joined
          </div>
          <div>
            <strong>{regs}</strong>Registrations
          </div>
        </div>

        <div className="acols">
          <form id="ef" className="side" onSubmit={handleSubmit}>
            <h4>Create event</h4>
            <label className="field-label">Title</label>
            <input
              name="t"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label className="field-label">Club</label>
            <select name="club" value={clubId} onChange={(e) => setClubId(e.target.value)}>
              {cl.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.n}
                </option>
              ))}
            </select>

            <label className="field-label">Category</label>
            <select name="cat" value={cat} onChange={(e) => setCat(e.target.value)}>
              {EC.slice(1).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <label className="field-label">Date</label>
            <input
              name="date"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <label className="field-label">Time</label>
            <input
              name="time"
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />

            <label className="field-label">Venue</label>
            <input
              name="v"
              type="text"
              required
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
            />

            <label className="field-label">Capacity</label>
            <input
              name="cap"
              type="number"
              required
              min={1}
              value={cap}
              onChange={(e) => setCap(e.target.value)}
            />

            <label className="field-label">Description</label>
            <textarea
              name="d"
              rows="2"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            ></textarea>

            <button className="btn btn-primary btn-block">Publish event</button>
          </form>

          <div>
            <h2 className="h2">Events &amp; registrations</h2>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Event</th>
                    <th>Date</th>
                    <th>Registered</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {ev.map((e) => {
                    const r = users.filter((x) => x.events.includes(e.id));
                    return (
                      <tr key={e.id}>
                        <td>
                          <b>{e.t}</b>
                          <small>
                            {clubOf(e.club)?.n}
                            {r.length ? ' · ' + r.map((x) => x.name).join(', ') : ''}
                          </small>
                        </td>
                        <td>{e.date}</td>
                        <td>
                          {e.n + r.length}/{e.cap}
                        </td>
                        <td>
                          {e.custom ? (
                            <button className="del" onClick={() => deleteCustomEvent(e.id)}>
                              Delete
                            </button>
                          ) : null}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <h2 className="h2">
              Members <span className="cnt">{mem.length}</span>
            </h2>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Roll no.</th>
                    <th>Year</th>
                    <th>Club</th>
                  </tr>
                </thead>
                <tbody>
                  {mem.length ? (
                    mem.map((x) => (
                      <tr key={x.email}>
                        <td>
                          {x.name}
                          <small>{x.email}</small>
                        </td>
                        <td>{x.roll}</td>
                        <td>{x.year || '—'}</td>
                        <td>
                          {x.clubs
                            .filter((i) => ids.includes(i))
                            .map((i) => clubOf(i)?.n)
                            .join(', ')}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4}>No members yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
