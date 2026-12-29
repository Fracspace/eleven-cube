"use client";
import { useEffect } from "react";
import type Lenis from "lenis";

/*
 * Client-side motion for the whole page, ported from the original single-file site:
 * Lenis smooth scroll, in-page anchor scrolling, the Three.js cube, the pinned hero story,
 * manifesto word reveal, horizontal services track, process steps and the CTA clip.
 * It works on the server-rendered DOM by selector, so the section components stay static.
 */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

type Cube = { size: () => void; draw: (p: number, t: number) => void; dispose: () => void };

async function createCube(canvas: HTMLCanvasElement, signal: { off: boolean }): Promise<Cube | null> {
  const T = await import("three");
  if (signal.off) return null;
  // The original used three r128, where hex colours were used as-is and lights were not physically scaled.
  T.ColorManagement.enabled = false;
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  r.outputColorSpace = T.SRGBColorSpace;
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
  const sc = new T.Scene();
  const cam = new T.PerspectiveCamera(28, 1, 0.1, 60);
  cam.position.z = 14;

  // studio of soft green light panels, used only for reflections
  const env = new T.Scene();
  env.background = new T.Color("#010504");
  const panels: [string, number, [number, number, number], [number, number, number]][] = [
    ["#b8ffe2", 9, [0, 7, 2], [7, 0.1, 3]],
    ["#18c98d", 10, [-7, 1, 3], [0.1, 7, 3]],
    ["#0fae9a", 6, [7, -1, 1], [0.1, 8, 2]],
    ["#eafff6", 10, [3, 3, 8], [1.2, 6, 0.1]],
    ["#0b6b4c", 5, [0, -7, 0], [9, 0.1, 9]],
    ["#1fd79a", 6, [-3, -1, -8], [7, 3, 0.1]],
  ];
  for (const [c, k, p, s] of panels) {
    const m = new T.Mesh(new T.BoxGeometry(...s), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k) }));
    m.position.set(...p);
    env.add(m);
  }
  const pm = new T.PMREMGenerator(r);
  const envRT = pm.fromScene(env, 0.03);
  sc.environment = envRT.texture;
  const key = new T.DirectionalLight("#d8fff0", 0.75 * Math.PI);
  key.position.set(3, 6, 7);
  sc.add(key);

  // bevelled cubelet
  const s = 0.36, q = 0.08, sh = new T.Shape();
  sh.moveTo(-s + q, -s);
  sh.lineTo(s - q, -s);
  sh.quadraticCurveTo(s, -s, s, -s + q);
  sh.lineTo(s, s - q);
  sh.quadraticCurveTo(s, s, s - q, s);
  sh.lineTo(-s + q, s);
  sh.quadraticCurveTo(-s, s, -s, s - q);
  sh.lineTo(-s, -s + q);
  sh.quadraticCurveTo(-s, -s, -s + q, -s);
  const geo = new T.ExtrudeGeometry(sh, { depth: s * 2, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 5, curveSegments: 5 });
  geo.center();
  const mats = [0, 1, 2].map(() => [
    new T.MeshPhysicalMaterial({ color: "#0b4631", metalness: 0.85, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.12, emissive: "#0fa673", emissiveIntensity: 0 }),
    new T.MeshPhysicalMaterial({ color: "#1fd696", metalness: 0.35, roughness: 0.22, clearcoat: 1, emissive: "#10b87c", emissiveIntensity: 0.3 }),
  ]);
  const grp = new T.Group();
  sc.add(grp);
  type Bit = { mesh: InstanceType<typeof T.Mesh>; x: number; y: number; z: number; k: number };
  const bits: Bit[] = [];
  const lit = new Set(["1,1,1", "-1,1,0", "1,0,-1", "0,0,1", "-1,-1,1", "1,-1,0", "0,1,-1"]);
  for (let x = -1; x < 2; x++)
    for (let y = -1; y < 2; y++)
      for (let z = -1; z < 2; z++) {
        const l = 1 - y;
        const mesh = new T.Mesh(geo, mats[l][lit.has(`${x},${y},${z}`) ? 1 : 0]);
        grp.add(mesh);
        bits.push({ mesh, x, y, z, k: 0.7 + ((x * 7 + y * 13 + z * 5 + 40) % 9) / 12 });
      }

  // keyframes: p, x, y (share of view), scale, tiltX, turnY, spread, layer gap, focused layer
  const wide = [
    [0, 0.235, 0, 1, 0.5, 0.72, 0, 0, -1],
    [0.07, 0.235, 0, 1, 0.5, 0.9, 0, 0, -1],
    [0.22, 0, 0.165, 0.49, 0.62, 2, 0.62, 0, -1],
    [0.31, 0, 0.165, 0.5, 0.6, 2.45, 0.72, 0, -1],
    [0.44, -0.22, 0, 0.82, 0.4, 3.7, 0, 0.85, 0],
    [0.54, -0.22, 0, 0.82, 0.4, 3.95, 0, 0.85, 0],
    [0.65, -0.22, 0, 0.82, 0.4, 5.2, 0, 0.85, 1],
    [0.75, -0.22, 0, 0.82, 0.4, 5.45, 0, 0.85, 1],
    [0.86, -0.22, 0, 0.82, 0.4, 6.7, 0, 0.85, 2],
    [1, -0.22, 0, 0.82, 0.4, 7, 0, 0.85, 2],
  ];
  const tall = wide.map((k) => {
    const c = [...k];
    c[1] = 0;
    c[2] = k[0] < 0.1 ? -0.29 : k[0] < 0.4 ? 0.12 : 0.17;
    c[3] = k[0] < 0.1 ? 0.74 : k[0] < 0.4 ? 0.86 : 0.82;
    return c;
  });

  let W = 0, H = 0, vw = 1, vh = 1;
  const mx = { x: 0, y: 0, cx: 0, cy: 0 };
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType === "mouse") {
      mx.x = e.clientX / innerWidth - 0.5;
      mx.y = e.clientY / innerHeight - 0.5;
    }
  };
  addEventListener("pointermove", onPointer, { passive: true });

  const size = () => {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    r.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 860 ? 1.5 : 2));
    r.setSize(W, H, false);
    cam.aspect = W / H;
    cam.updateProjectionMatrix();
    vh = 2 * 14 * Math.tan((14 * Math.PI) / 180);
    vw = vh * cam.aspect;
  };
  size();

  const focus = [0, 0, 0];
  const draw = (p: number, t: number) => {
    const K = W <= 860 ? tall : wide;
    let i = 0;
    while (i < K.length - 2 && p > K[i + 1][0]) i++;
    const a = K[i], b = K[i + 1], e = ease(a[0], b[0], p), v = (n: number) => mix(a[n], b[n], e);
    mx.cx += (mx.x - mx.cx) * 0.05;
    mx.cy += (mx.y - mx.cy) * 0.05;
    const fit = W <= 860 ? Math.min(vw / 5.6, vh / (H < 720 ? 14.5 : 12.5)) : Math.min(1, vw / 11.2);
    grp.position.set(v(1) * vw, v(2) * vh + Math.sin(t * 0.7) * 0.05, 0);
    grp.scale.setScalar(v(3) * fit);
    grp.rotation.set(v(4) + mx.cy * 0.18, v(5) + Math.sin(t * 0.35) * 0.07 + mx.cx * 0.3, 0);
    const sp = v(6), gap = v(7), f = e < 0.5 ? a[8] : b[8];
    for (const u of bits) {
      const o = 0.985 * (1 + sp * u.k);
      u.mesh.position.set(u.x * o, u.y * (o + gap), u.z * o);
      u.mesh.rotation.set(sp * u.z * 0.5 * u.k, sp * u.x * 0.6 * u.k, sp * u.y * 0.4);
    }
    mats.forEach((m, n) => {
      focus[n] += ((f === n ? 1 : 0) - focus[n]) * 0.1;
      m[0].emissiveIntensity = focus[n] * 0.3;
      m[1].emissiveIntensity = 0.3 + focus[n] * 0.35;
      const dim = f < 0 ? 0.42 : f === n ? 0.6 : 0.16;
      m.forEach((z) => (z.envMapIntensity = mix(z.envMapIntensity, dim, 0.1)));
    });
    r.render(sc, cam);
  };

  const dispose = () => {
    removeEventListener("pointermove", onPointer);
    geo.dispose();
    mats.flat().forEach((m) => m.dispose());
    env.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        (o.material as InstanceType<typeof T.Material>).dispose();
      }
    });
    envRT.dispose();
    pm.dispose();
    r.dispose();
  };

  return { size, draw, dispose };
}

export default function ScrollEngine() {
  useEffect(() => {
    const $ = <E extends Element = HTMLElement>(s: string) => document.querySelector(s) as E;
    const $$ = <E extends Element = HTMLElement>(s: string) => [...document.querySelectorAll(s)] as E[];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const signal = { off: false };
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: K, fn: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      addEventListener(t, fn, o);
      cleanups.push(() => removeEventListener(t, fn, o));
    };

    /* ---- smooth scroll + in-page anchors ---- */
    let lenis: Lenis | null = null;
    if (!still) {
      import("lenis").then(({ default: L }) => {
        if (signal.off) return;
        lenis = new L({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
      });
    }
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href")!;
      const t = href.length > 1 ? document.querySelector<HTMLElement>(href) : null;
      if (!t) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { duration: 1.5, easing: (x: number) => 1 - (1 - x) ** 4 });
      else t.scrollIntoView({ behavior: still ? "auto" : "smooth" });
      try {
        history.replaceState(null, "", href);
      } catch {}
    };
    document.addEventListener("click", onAnchor);
    cleanups.push(() => document.removeEventListener("click", onAnchor));

    /* ---- 3D cube ---- */
    const canvas = $<HTMLCanvasElement>("#gl");
    let gl: Cube | null = null;
    let fallback: Element | null = null;
    createCube(canvas, signal)
      .then((c) => {
        if (signal.off) c?.dispose();
        else gl = c;
      })
      .catch(() => {
        if (signal.off) return;
        canvas.insertAdjacentHTML("afterend", '<svg class="fallback" aria-hidden="true"><use href="#cube"/></svg>');
        fallback = canvas.nextElementSibling;
      });

    /* ---- scroll scenes ---- */
    const story = $(".story");
    const lays = $$(".lay").map((el) => ({ el, a: +el.dataset.a!, b: +el.dataset.b! }));
    const hs = $(".hs"), track = $("#track"), how = $(".how"), steps = $$(".how li"), cta = $("#cta");
    const words = [...$("#say").children] as HTMLElement[];
    const say = $("#say");
    let run = 0, lastW = 0;
    const layout = () => {
      const big = innerWidth > 980 && innerHeight >= 620 && !still;
      hs.classList.toggle("on", big);
      how.classList.toggle("on", big && innerHeight >= 700);
      track.style.transform = "";
      run = big ? track.scrollWidth - innerWidth : 0;
      hs.style.height = big ? run + innerHeight + "px" : "";
      gl?.size();
    };
    layout();
    on("resize", () => {
      if (innerWidth !== lastW || innerWidth > 980) {
        lastW = innerWidth;
        layout();
      }
    });
    document.fonts?.ready.then(() => !signal.off && layout());

    for (const b of $$<HTMLButtonElement>(".nav .btn")) {
      const fn = () =>
        track.scrollBy({ left: +b.dataset.dir! * ((track.firstElementChild as HTMLElement).offsetWidth + 20), behavior: still ? "auto" : "smooth" });
      b.addEventListener("click", fn);
      cleanups.push(() => b.removeEventListener("click", fn));
    }

    const prog = (el: Element) => {
      const b = el.getBoundingClientRect();
      return clamp(-b.top / Math.max(1, b.height - innerHeight));
    };
    let p: number | null = null, h = 0, raf = 0;
    const frame = (ms: number) => {
      lenis?.raf(ms);
      const box = story.getBoundingClientRect();
      const goal = still ? 0 : prog(story);
      p = p === null ? goal : p + (goal - p) * 0.14;
      if (box.bottom > 0) {
        if (!still)
          for (const l of lays) {
            const o = ease(l.a - 0.05, l.a, p) * (1 - ease(l.b, l.b + 0.05, p));
            l.el.style.opacity = String(o);
            l.el.style.visibility = o < 0.01 ? "hidden" : "visible";
            l.el.style.transform = `translate3d(0,${(p < l.a ? 1 - o : o - 1) * 46}px,0)`;
          }
        gl?.draw(p, still ? 0 : ms / 1000);
      }
      if (!still) {
        const sb = say.getBoundingClientRect();
        const sp = clamp((innerHeight * 0.82 - sb.top) / (sb.height + innerHeight * 0.3)) * (words.length + 6);
        if (sb.bottom > 0 && sb.top < innerHeight) words.forEach((w, i) => (w.style.opacity = String(mix(0.24, 1, clamp((sp - i) / 6)))));
        if (run) {
          h += (prog(hs) - h) * 0.16;
          track.style.transform = `translate3d(${-h * run}px,0,0)`;
        }
        const pin = how.classList.contains("on"), q = prog(how);
        steps.forEach((s, i) => {
          const v = pin ? ease(i * 0.22, i * 0.22 + 0.12, q + 0.12) : ease(innerHeight * 0.85, innerHeight * 0.6, s.getBoundingClientRect().top);
          s.style.setProperty("--on", String(v));
        });
        cta.style.setProperty("--c", String(1 - clamp((innerHeight - cta.getBoundingClientRect().top) / (innerHeight * 0.75))));
        raf = requestAnimationFrame(frame);
      }
    };
    if (still) {
      steps[0]?.style.setProperty("--on", "1");
      // the cube loads asynchronously; draw once more when it is ready and on resize
      const once = () => (raf = requestAnimationFrame(frame));
      on("resize", once);
      const iv = setInterval(() => gl && (once(), clearInterval(iv)), 100);
      cleanups.push(() => clearInterval(iv));
    }
    raf = requestAnimationFrame(frame);

    return () => {
      signal.off = true;
      cancelAnimationFrame(raf);
      cleanups.forEach((c) => c());
      lenis?.destroy();
      gl?.dispose();
      (fallback as Element | null)?.remove();
    };
  }, []);

  return null;
}
