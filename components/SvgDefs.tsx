/** Shared gradients and the cube logo symbol, referenced by url(#g) / <use href="#cube"> across the page. */
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#a4f8d8" />
          <stop offset="1" stopColor="#149c6d" />
        </linearGradient>
        <linearGradient id="d" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#14614a" />
          <stop offset="1" stopColor="#05201650" />
        </linearGradient>
        <linearGradient id="f" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#2bd59a" stopOpacity=".55" />
          <stop offset="1" stopColor="#2bd59a" stopOpacity="0" />
        </linearGradient>
        <symbol id="cube" viewBox="0 0 40 44">
          <path d="M20 1 38 11 20 21 2 11Z" fill="#a4f8d8" />
          <path d="M2 14 18.500 23.200V43L2 33.500Z" fill="#17b881" />
          <path d="M38 14 21.500 23.200V43L38 33.500Z" fill="#0c5f45" />
        </symbol>
      </defs>
    </svg>
  );
}
