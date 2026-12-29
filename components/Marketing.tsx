const items: { big?: boolean; h: string; p: string; vb: string; art: React.ReactNode }[] = [
  {
    big: true,
    h: "Performance Marketing",
    p: "ROI-focused paid ad campaigns across Google, Meta, and LinkedIn designed to lower acquisition costs and maximize revenue.",
    vb: "0 0 700 370",
    art: (
      <>
        <path d="M0 312C110 300 150 262 236 258s120-24 190-86S572 78 700 52v318H0Z" fill="url(#f)" />
        <path d="M0 312C110 300 150 262 236 258s120-24 190-86S572 78 700 52" fill="none" stroke="#a4f8d8" strokeWidth="4" />
        <path d="M0 210c140 14 260 42 380 72s210 34 320 40" fill="none" stroke="#3aa37d" strokeWidth="2.500" strokeDasharray="7 8" />
        <circle cx="426" cy="172" r="9" fill="#02130c" stroke="#dffbef" strokeWidth="4" />
        <g fontSize="17" fill="#dffbef">
          <text x="444" y="196">Revenue</text>
          <text x="444" y="280" fill="#8fdcbc">Acquisition cost</text>
        </g>
      </>
    ),
  },
  {
    h: "Social Media Management",
    p: "End-to-end content planning, posting, community management, and growth strategies that build loyal brand audiences.",
    vb: "0 0 500 370",
    art: (
      <g transform="rotate(-9 250 185)">
        <g fill="#0b4632">
          <rect x="80" y="-20" width="106" height="132" rx="14" />
          <rect x="80" y="126" width="106" height="132" rx="14" />
          <rect x="80" y="272" width="106" height="132" rx="14" />
          <rect x="200" y="-60" width="106" height="132" rx="14" />
          <rect x="200" y="232" width="106" height="132" rx="14" />
          <rect x="320" y="-10" width="106" height="132" rx="14" />
          <rect x="320" y="136" width="106" height="132" rx="14" />
          <rect x="320" y="282" width="106" height="132" rx="14" />
        </g>
        <rect x="200" y="86" width="106" height="132" rx="14" fill="url(#g)" />
        <path d="M253 172c-34-20-24-46-8-42 5 1 7 5 8 8 1-3 3-7 8-8 16-4 26 22-8 42Z" fill="#02130c" />
        <path d="m80 236 38-44 26 24 18-16 24 28v16a14 14 0 0 1-14 14H94a14 14 0 0 1-14-14Z" fill="#1f8f69" />
        <circle cx="374" cy="194" r="26" fill="#1f8f69" />
        <path d="m366 180 24 14-24 14Z" fill="#a4f8d8" />
      </g>
    ),
  },
  {
    h: "Graphic Design",
    p: "Cohesive brand identities, ad creatives, pitch decks, and social visuals that make your business instantly recognizable.",
    vb: "0 0 500 370",
    art: (
      <>
        <g fill="none" stroke="#3aa37d">
          <path d="M120 60h260v250H120z" />
          <path d="M250 30v310M90 185h320" strokeDasharray="4 7" />
        </g>
        <path d="M250 74 346 130v110l-96 56-96-56V130Z" fill="url(#g)" />
        <path d="M154 130 250 185l96-55M250 185v111" stroke="#04281b" strokeWidth="5" fill="none" />
        <path d="M250 74C330 30 420 60 430 126" stroke="#dffbef" strokeWidth="2" fill="none" />
        <g fill="#02130c" stroke="#dffbef" strokeWidth="2">
          <rect x="244" y="68" width="12" height="12" />
          <rect x="340" y="124" width="12" height="12" />
          <rect x="340" y="234" width="12" height="12" />
          <rect x="244" y="290" width="12" height="12" />
          <rect x="148" y="234" width="12" height="12" />
          <rect x="148" y="124" width="12" height="12" />
          <circle cx="430" cy="126" r="6" />
        </g>
      </>
    ),
  },
  {
    big: true,
    h: "Video Editing",
    p: "High-impact short-form reels, brand films, and promotional edits engineered to hook viewers and drive engagement.",
    vb: "0 0 700 370",
    art: (
      <>
        <rect x="210" y="34" width="280" height="158" rx="12" fill="#02130c" />
        <path d="M210 192v-40l70-60 60 48 44-34 106 74v0a12 12 0 0 1-12 12H222Z" fill="#137a57" />
        <circle cx="430" cy="78" r="18" fill="#a4f8d8" />
        <circle cx="350" cy="113" r="30" fill="#f1fbf6" />
        <path d="m342 98 24 15-24 15Z" fill="#02130c" />
        <g fill="#02130c">
          <rect x="40" y="226" width="620" height="38" rx="8" />
          <rect x="40" y="272" width="620" height="38" rx="8" />
          <rect x="40" y="318" width="620" height="30" rx="8" />
        </g>
        <g fill="#1f8f69">
          <rect x="44" y="230" width="150" height="30" rx="6" />
          <rect x="198" y="230" width="96" height="30" rx="6" />
          <rect x="420" y="230" width="180" height="30" rx="6" />
          <rect x="120" y="276" width="110" height="30" rx="6" />
          <rect x="380" y="276" width="140" height="30" rx="6" />
        </g>
        <rect x="298" y="230" width="118" height="30" rx="6" fill="url(#g)" />
        <path d="M52 333h590" stroke="#2bd59a" strokeWidth="14" strokeDasharray="3 5" />
        <path d="M350 214v140" stroke="#fff" strokeWidth="2.500" />
        <path d="M341 208h18v10l-9 9-9-9Z" fill="#fff" />
      </>
    ),
  },
];

export default function Marketing() {
  return (
    <section className="sec mk">
      <div className="wrap">
        <h2 className="grad">Creative &amp; Marketing Services</h2>
        <div className="pair">
          {items.map((it) => (
            <article key={it.h} className={it.big ? "big" : undefined}>
              <svg viewBox={it.vb} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                {it.art}
              </svg>
              <h3>{it.h}</h3>
              <p className="soft">{it.p}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
