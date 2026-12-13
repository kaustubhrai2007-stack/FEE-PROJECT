import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { bgStyle } from '../utils/helpers';

export default function ClubCard({ club }) {
  const { clubMembers } = useApp();

  return (
    <Link className="ccard" to={`/club?id=${club.id}`}>
      <div className="cb" style={bgStyle(club)}>
        <span className="pill">{club.cat}</span>
        <span className="ico">{club.i}</span>
      </div>
      <div className="cbd">
        <h3>{club.n}</h3>
        <p>{club.d.slice(0, 85)}…</p>
        <div className="cm">
          <span>
            👥 {clubMembers(club)}/{club.cap}
          </span>
          <span className="bdg">{club.b}</span>
        </div>
      </div>
    </Link>
  );
}
