import type { CSSProperties } from "react";

const steps = [
  ["Discover & Audit", "We map out your business goals, technical bottlenecks, and market opportunities."],
  ["Architect & Plan", "We design a unified roadmap combining the right tech stack, AI tools, and marketing channels."],
  ["Build & Launch", "Our developers, AI engineers, and creative team execute in agile sprints with full transparency."],
  ["Optimize & Scale", "Post-launch, we track analytics, refine ad performance, and upgrade systems to keep you ahead."],
];

export default function Process() {
  return (
    <section className="sec how" id="process">
      <div className="hold wrap">
        <h2 className="grad">From Idea to Impact in Four Clear Steps</h2>
        <ol className="steps">
          {steps.map(([h, p], i) => (
            <li key={h} style={{ "--i": i } as CSSProperties}>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <h3>{h}</h3>
              <p>{p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
