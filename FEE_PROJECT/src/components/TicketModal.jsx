import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { useApp } from '../context/AppContext';
import { bgStyle, clubOf, dt, tid, tp } from '../utils/helpers';

export default function TicketModal() {
  const { ticketEventId, closeTicket, user, events } = useApp();
  const qrRef = useRef(null);

  const event = ticketEventId ? events.find((x) => x.id === ticketEventId) : null;
  const club = event ? clubOf(event.club) : null;
  const show = Boolean(ticketEventId && user && event && club);

  const code = show ? tid(user, event) : '';

  useEffect(() => {
    if (!show || !qrRef.current) return;
    const container = qrRef.current;
    container.innerHTML = '';
    const canvas = document.createElement('canvas');
    QRCode.toCanvas(
      canvas,
      `CC|${event.id}|${user.email}|${code}`,
      { width: 120, margin: 0 },
      (err) => {
        if (err) {
          container.textContent = code;
        } else {
          container.appendChild(canvas);
        }
      },
    );
  }, [show, event, user, code]);

  useEffect(() => {
    if (!show) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeTicket();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [show, closeTicket]);

  if (!show) return null;

  const x = dt(event.date);
  const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    event.t,
  )}&dates=${tp(event)}/${tp(event, 2)}&location=${encodeURIComponent(
    event.v + ', Chitkara University',
  )}&details=${encodeURIComponent(event.d)}`;

  const downloadIcs = () => {
    const t = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:${code}@campusconnect\r\nDTSTART:${tp(
      event,
    )}\r\nDTEND:${tp(event, 2)}\r\nSUMMARY:${event.t}\r\nLOCATION:${event.v}\r\nDESCRIPTION:${
      event.d
    }\r\nEND:VEVENT\r\nEND:VCALENDAR`;
    const l = document.createElement('a');
    l.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' }));
    l.download = event.id + '.ics';
    l.click();
  };

  return (
    <div
      id="tm"
      className="ov show"
      onClick={(ev) => {
        if (ev.target.id === 'tm') closeTicket();
      }}
    >
      <div className="fbox tk">
        <button className="fx" id="tx" onClick={closeTicket}>
          ✕
        </button>
        <div className="tkh" style={bgStyle(club)}>
          <span className="pill">{event.cat}</span>
          <h3>{event.t}</h3>
        </div>
        <div className="tkb">
          <div className="tkq" id="qr" ref={qrRef}></div>
          <div>
            <small>ATTENDEE</small>
            <b>{user.name}</b>
            <small>ROLL NO.</small>
            <b>{user.roll || '—'}</b>
            <small>DATE &amp; TIME</small>
            <b>
              {x.d} {x.m} · {event.time}
            </b>
            <small>VENUE</small>
            <b>{event.v}</b>
          </div>
        </div>
        <p className="tkc">{code}</p>
        <div className="fa">
          <a href={gCalUrl} target="_blank" rel="noopener noreferrer">
            ＋ Google Calendar
          </a>
          <button id="ics" onClick={downloadIcs}>
            ⬇ .ics file
          </button>
        </div>
      </div>
    </div>
  );
}
