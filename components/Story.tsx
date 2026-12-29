/** Pinned hero story: a 600vh section whose layers fade in/out over the 3D cube (driven by ScrollEngine). */
const pillars = [
  { a: ".43", b: ".54", h: "AI-First Execution", p: "We don’t just build standard tools; we integrate intelligent automations, chatbots, and voice agents that save hours and capture leads 24/7." },
  { a: ".64", b: ".75", h: "Design That Converts", p: "From crisp graphic design to high-retention video editing, every visual is crafted to turn viewers into paying customers." },
  { a: ".85", b: "2", h: "Cross-Industry Expertise", p: "Whether you are in PropTech, hospitality, e-commerce, or global trade, we tailor our tech and marketing stacks to your exact industry dynamics." },
];

export default function Story() {
  return (
    <section className="story" id="top">
      <span id="about"></span>
      <div className="stage">
        <canvas id="gl" aria-hidden="true"></canvas>
        <div className="lay hero" data-a="-1" data-b=".05">
          <div className="wrap">
            <h1>
              <span className="grad">
                Build Smarter.<br />Market Louder.<br />Scale Faster.
              </span>
            </h1>
            <p>
              Eleven-Cube is your full-stack IT and digital marketing partner. From AI-powered automations and custom
              software to high-converting performance marketing, we engineer the systems and campaigns that grow modern
              businesses.
            </p>
            <div className="row">
              <a className="btn go" href="#contact">Start Your Project</a>
              <a className="btn" href="#services">Explore Our Services</a>
            </div>
          </div>
          <div className="trust wrap">
            Powering growth across PropTech, Hospitality, E-Commerce, Logistics, and Creative Services.
          </div>
        </div>
        <div className="lay mid" data-a=".19" data-b=".31">
          <div className="wrap">
            <p className="tag">Who We Are</p>
            <h2 className="grad">Technology Meets Storytelling Under One Roof.</h2>
          </div>
        </div>
        {pillars.map((x) => (
          <div key={x.h} className="lay pil" data-a={x.a} data-b={x.b}>
            <div className="wrap">
              <div className="t">
                <h2 className="grad">{x.h}</h2>
                <p>{x.p}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
