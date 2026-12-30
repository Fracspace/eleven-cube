import { Fragment } from "react";

const text =
  "Most companies force you to choose between great engineering and great marketing. At Eleven-Cube, we bridge the gap. We build the digital foundations: websites, apps, custom software, and intelligent AI agents. Then we drive the right audience straight to them through data-backed marketing and scroll-stopping creative. One team, one strategy, zero friction.";

/** Each word is its own span so ScrollEngine can light them up as you scroll. */
export default function Manifesto() {
  const words = text.split(" ");
  return (
    <section className="sec say">
      <div className="wrap">
        <p id="say">
          {words.map((w, i) => (
            <Fragment key={i}>
              <span style={w.includes("Eleven") ? { whiteSpace: "nowrap" } : undefined}>{w}</span>
              {i < words.length - 1 ? " " : null}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
