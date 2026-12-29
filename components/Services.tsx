/** Horizontal service cards. On large screens ScrollEngine pins the section and scrolls the track sideways. */
function waveBars() {
  const bars = [];
  for (let i = 0; i < 41; i++) {
    const h = 12 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37)) * 96 * Math.exp(-(((i - 20) / 13) ** 2));
    bars.push(
      <rect key={i} x={29 + i * 9.9} y={150 - h / 2} width="4.500" height={h} rx="2.200" fill={Math.abs(i - 20) < 9 ? "#b9fae0" : "#27a87a"} />
    );
  }
  return bars;
}

const cards: { h: string; p: string; art: React.ReactNode }[] = [
  {
    h: "Web Development",
    p: "Fast, responsive, SEO-ready websites built to impress visitors and convert traffic into inquiries.",
    art: (
      <g>
        <path d="M70 60h330a14 14 0 0 1 14 14v196H56V74a14 14 0 0 1 14-14Z" fill="#021009" stroke="#2f8f6d" />
        <path d="M56 92h358" stroke="#2f8f6d" />
        <circle cx="75" cy="76" r="4" fill="#7ff2c4" />
        <circle cx="90" cy="76" r="4" fill="#1f7f5d" />
        <circle cx="105" cy="76" r="4" fill="#1f7f5d" />
        <rect x="82" y="120" width="140" height="16" rx="4" fill="#dffbef" />
        <rect x="82" y="144" width="104" height="16" rx="4" fill="#7ff2c4" />
        <rect x="82" y="176" width="126" height="7" rx="3" fill="#2f6b55" />
        <rect x="82" y="190" width="98" height="7" rx="3" fill="#2f6b55" />
        <rect x="82" y="214" width="70" height="24" rx="6" fill="url(#g)" />
        <path d="M250 118h138v128H250Z" fill="url(#d)" />
        <path d="m319 138 44 25v49l-44 25-44-25v-49Z" fill="url(#g)" opacity=".9" />
        <path d="m275 163 44 25 44-25M319 188v49" stroke="#04140e" strokeWidth="3" fill="none" />
      </g>
    ),
  },
  {
    h: "App Development",
    p: "Intuitive iOS and Android applications engineered for seamless user experiences and scalable performance.",
    art: (
      <>
        <rect x="252" y="78" width="124" height="240" rx="22" fill="#031a11" stroke="#1f7f5d" />
        <rect x="268" y="110" width="92" height="60" rx="10" fill="url(#d)" />
        <rect x="268" y="182" width="92" height="12" rx="4" fill="#1c5c46" />
        <rect x="268" y="204" width="66" height="12" rx="4" fill="#1c5c46" />
        <rect x="112" y="40" width="154" height="290" rx="28" fill="#020d08" stroke="#7ff2c4" strokeWidth="1.500" />
        <rect x="166" y="52" width="46" height="11" rx="6" fill="#0f3d2d" />
        <rect x="130" y="84" width="80" height="13" rx="4" fill="#dffbef" />
        <rect x="130" y="110" width="118" height="78" rx="14" fill="url(#g)" />
        <path d="m146 170 22-24 18 14 32-34" stroke="#02130c" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="130" y="202" width="54" height="54" rx="12" fill="url(#d)" />
        <rect x="194" y="202" width="54" height="54" rx="12" fill="url(#d)" />
      </>
    ),
  },
  {
    h: "Custom Software Development",
    p: "Tailored internal tools, CRMs, and enterprise platforms built around your exact operational workflows.",
    art: (
      <>
        <g stroke="#256f55">
          <path d="M56 62h108v208H56z" fill="#020f0a" />
          <path d="M176 62h108v208H176z" fill="#020f0a" />
          <path d="M296 62h108v208H296z" fill="#020f0a" />
        </g>
        <g fill="#8fdcbc">
          <rect x="70" y="78" width="46" height="8" rx="3" />
          <rect x="190" y="78" width="60" height="8" rx="3" />
          <rect x="310" y="78" width="38" height="8" rx="3" />
        </g>
        <g fill="url(#d)">
          <rect x="68" y="100" width="84" height="48" rx="8" />
          <rect x="68" y="156" width="84" height="48" rx="8" />
          <rect x="68" y="212" width="84" height="48" rx="8" />
          <rect x="188" y="156" width="84" height="48" rx="8" />
          <rect x="308" y="100" width="84" height="48" rx="8" />
        </g>
        <g transform="rotate(-5 240 126)">
          <rect x="196" y="98" width="100" height="56" rx="9" fill="url(#g)" />
          <rect x="208" y="111" width="54" height="8" rx="3" fill="#02130c" />
          <rect x="208" y="127" width="74" height="6" rx="3" fill="#0b5a40" />
        </g>
      </>
    ),
  },
  {
    h: "AI Automations",
    p: "Eliminate repetitive manual tasks by connecting your apps, CRMs, and databases with smart automated workflows.",
    art: (
      <>
        <g fill="#03150e" stroke="#2f8f6d">
          <path d="M48 74h104l16 46H64Z" />
          <path d="M64 180h104l16 46H80Z" />
          <path d="M322 128h90l16 46h-90Z" />
        </g>
        <path d="M160 97c36 0 20 52 48 52M176 203c30 0 14-52 34-52M296 151h34" fill="none" stroke="#7ff2c4" strokeWidth="2" strokeDasharray="5 5" />
        <path d="M194 120h92l22 62h-92Z" fill="url(#g)" />
        <path d="m254 131-15 24h12l-4 17 16-24h-12Z" fill="#02130c" />
        <g fill="#8fdcbc" fontSize="14" textAnchor="middle">
          <text x="108" y="102">New lead</text>
          <text x="124" y="208">Form fill</text>
          <text x="375" y="156">CRM</text>
        </g>
      </>
    ),
  },
  {
    h: "AI Chatbots",
    p: "24/7 intelligent chat assistants trained on your business data to answer queries, qualify leads, and book appointments instantly.",
    art: (
      <g fontSize="15">
        <path d="M72 54h210a16 16 0 0 1 16 16v26a16 16 0 0 1-16 16H56V70a16 16 0 0 1 16-16Z" fill="#0c3a2a" />
        <text x="76" y="88" fill="#dffbef">Do you have a slot tomorrow?</text>
        <path d="M172 128h216a16 16 0 0 1 16 16v44H172a16 16 0 0 1-16-16v-28a16 16 0 0 1 16-16Z" fill="url(#g)" />
        <text x="176" y="163" fill="#02130c">Yes, 11 AM is open. Book it?</text>
        <path d="M72 204h70a16 16 0 0 1 16 16v26a16 16 0 0 1-16 16H56v-42a16 16 0 0 1 16-16Z" fill="#0c3a2a" />
        <g fill="#7ff2c4">
          <circle cx="90" cy="233" r="4" />
          <circle cx="106" cy="233" r="4" opacity=".7" />
          <circle cx="122" cy="233" r="4" opacity=".4" />
        </g>
      </g>
    ),
  },
  {
    h: "AI Voice Agents",
    p: "Human-like voice AI that handles inbound support, outbound follow-ups, and scheduling, so you never miss a call.",
    art: (
      <>
        <circle cx="230" cy="150" r="104" fill="url(#d)" opacity=".7" />
        <circle cx="230" cy="150" r="66" fill="#031a11" />
        {waveBars()}
      </>
    ),
  },
];

export default function Services() {
  return (
    <section className="hs" id="services">
      <div className="pin">
        <div className="top">
          <h2 className="grad">IT &amp; AI Solutions</h2>
        </div>
        <div className="track" id="track" tabIndex={0} aria-label="IT and AI services">
          {cards.map((c) => (
            <article className="card" key={c.h}>
              <svg viewBox="0 0 460 270" aria-hidden="true">
                {c.art}
              </svg>
              <div>
                <h3>{c.h}</h3>
                <p>{c.p}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="nav">
          <button className="btn" data-dir="-1" aria-label="Previous service">←</button>
          <button className="btn" data-dir="1" aria-label="Next service">→</button>
        </div>
      </div>
    </section>
  );
}
