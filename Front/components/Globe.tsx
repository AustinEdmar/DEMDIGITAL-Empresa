"use client";
import { useEffect, useRef } from "react";
import { feature } from "topojson-client";
import world from "world-atlas/countries-110m.json";

// Países do mapa-mundo (Angola = 1, destacada a branco)
const TERRA: Array<[number, number[][]]> = [];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const topo = world as any;
(feature(topo, topo.objects.countries) as unknown as GeoJSON.FeatureCollection).features.forEach((f) => {
  const g = f.geometry;
  if (!g) return;
  const polys = (g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : []) as number[][][][];
  polys.forEach((pl) => TERRA.push([String(f.id) === "024" ? 1 : 0, pl[0]]));
});

export default function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const x = c.getContext("2d");
    if (!x) return;
    const S = 900, R = 430, D = Math.PI / 180, la = -10 * D;
    c.width = c.height = S;
    let on = true, l0 = 18, raf = 0;
    let desenhou = false;
    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const io = new IntersectionObserver((e) => { on = e[0].isIntersecting; });
    io.observe(c);
    const P = (o: number, a: number): [number, number, number] => {
      const l = (o - l0) * D; a *= D;
      const z = Math.sin(la) * Math.sin(a) + Math.cos(la) * Math.cos(a) * Math.cos(l);
      let X = Math.cos(a) * Math.sin(l), Y = Math.cos(la) * Math.sin(a) - Math.sin(la) * Math.cos(a) * Math.cos(l);
      if (z < 0) { const k = Math.hypot(X, Y) || 1; X /= k; Y /= k; }
      return [450 + R * X, 450 - R * Y, z];
    };
    const path = (r: number[][]) => {
      let v = false;
      const q = r.map((p) => { const s = P(p[0], p[1]); v = v || s[2] > 0; return s; });
      if (!v) return false;
      x.beginPath();
      q.forEach((s, i) => (i ? x.lineTo(s[0], s[1]) : x.moveTo(s[0], s[1])));
      return true;
    };
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (!on || (desenhou && document.documentElement.dataset.pt === "1")) return;
      l0 = 18 + (reduce ? 0 : Math.sin(t / 4000) * 22);
      x.clearRect(0, 0, S, S);
      const g = x.createRadialGradient(320, 270, 40, 450, 450, R);
      g.addColorStop(0, "#2b63e8"); g.addColorStop(1, "#05154a");
      x.fillStyle = g; x.beginPath(); x.arc(450, 450, R, 0, 7); x.fill();
      x.strokeStyle = "rgba(156,192,255,.18)"; x.lineWidth = 1;
      for (let o = -180; o < 180; o += 20)
        for (let a = -80; a < 80; a += 4) {
          const p = P(o, a), q = P(o, a + 4);
          if (p[2] > 0 && q[2] > 0) { x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); }
        }
      TERRA.forEach(([ao, r]) => {
        if (!path(r)) return;
        x.fillStyle = ao ? "#fff" : "rgba(156,192,255,.45)"; x.fill();
        x.strokeStyle = ao ? "#fff" : "#0a2a8f"; x.lineWidth = 1; x.stroke();
      });
      const [px, py] = P(13.23, -8.84), k = (t / 1600) % 1;
      x.strokeStyle = `rgba(255,184,46,${1 - k})`; x.lineWidth = 4;
      x.beginPath(); x.arc(px, py, 10 + k * 45, 0, 7); x.stroke();
      x.fillStyle = "#ffb82e"; x.beginPath(); x.arc(px, py, 11, 0, 7); x.fill();
      x.font = "700 34px sans-serif"; x.fillStyle = "#05154a"; x.beginPath();
      if (x.roundRect) x.roundRect(px - 175, py - 25, 150, 50, 25); else x.rect(px - 175, py - 25, 150, 50);
      x.fill(); x.fillStyle = "#fff"; x.fillText("Luanda", px - 161, py + 12);
      desenhou = true;
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className="globo" aria-hidden="true" />;
}
