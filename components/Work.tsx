"use client";
import { useState } from "react";
import { clients } from "@/lib/clients";

export default function Work() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec work" id="work">
      <div className="wrap">
        <p className="tag">Trusted By</p>
        <h2 className="grad">Powering Forward-Thinking Brands Across Industries</h2>
        <p className="lead soft">
          From luxury resorts and D2C e-commerce to global export platforms, ambitious businesses trust Eleven-Cube to
          build and amplify their digital presence.
        </p>
        <div id="clients">
          {clients.map((c, i) => {
            const isOpen = open === i;
            return (
              <article key={c.name} className={`cl${isOpen ? " open" : ""}`}>
                <button aria-expanded={isOpen} aria-controls={`c${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <strong>{c.name}</strong>
                  <span>{c.industry}</span>
                  <i></i>
                </button>
                <div className="fold" id={`c${i}`}>
                  <div>
                    <div className="case">
                      <div>
                        <p className="sum">{c.summary}</p>
                        {c.services && (
                          <>
                            <h4>Services provided</h4>
                            <ul className="sv">
                              {c.services.map((s) => (
                                <li key={s}>{s}</li>
                              ))}
                            </ul>
                          </>
                        )}
                        <a href={`https://${c.url}`} target="_blank" rel="noopener noreferrer">
                          {c.url}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </div>
                      <div>
                        <h4>The challenge</h4>
                        <p>{c.challenge}</p>
                        <h4>Our solution</h4>
                        <p>{c.solution}</p>
                        {c.highlights && (
                          <dl>
                            {c.highlights.map(([t, d]) => (
                              <div key={t}>
                                <dt>{t}</dt>
                                <dd>{d}</dd>
                              </div>
                            ))}
                          </dl>
                        )}
                      </div>
                      {c.result && (
                        <div className="res">
                          <h4>{c.stats ? "The result" : "The outcome"}</h4>
                          <div>
                            {(c.stats ?? []).map(([n, l], k) => (
                              <p className="num" key={k}>
                                <b>{n}</b>
                                {l}
                              </p>
                            ))}
                            <p className="out">{c.result}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
