import React from 'react';

export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="phero">
      <div className="container">
        <span className="ey">
          <i></i>
          {eyebrow}
        </span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}
