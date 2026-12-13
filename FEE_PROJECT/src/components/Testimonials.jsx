import React from 'react';
import { TESTI } from '../data/campusData';
import { grad } from '../utils/helpers';

function TestimonialGroup({ items }) {
  return (
    <div className="tg">
      {items.map((t, idx) => (
        <figure className="tcard" key={`${t[1]}-${idx}`}>
          <blockquote>{t[0]}</blockquote>
          <figcaption>
            <span className="tav" style={{ background: grad(t[4]) }}>
              {t[1]
                .split(' ')
                .map((x) => x[0])
                .join('')}
            </span>
            <div>
              <b>{t[1]}</b>
              <small>
                {t[2]} — {t[3]}
              </small>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="testi" id="testimonials">
      <div className="container">
        <h2>What Our Students Say</h2>
        <p>
          Hear from students whose university lives were transformed by getting involved in campus
          clubs and events.
        </p>
      </div>
      <div className="container">
        <div className="tcols" id="tcols">
          {[0, 1, 2].map((colIdx) => {
            const colItems = TESTI.filter((_, j) => j % 3 === colIdx);
            return (
              <div className="tcol" key={colIdx}>
                <div
                  className="ttrack"
                  style={{
                    animationDuration: `${26 + colIdx * 6}s`,
                    animationDelay: `-${colIdx * 7}s`,
                  }}
                >
                  <TestimonialGroup items={colItems} />
                  <TestimonialGroup items={colItems} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
