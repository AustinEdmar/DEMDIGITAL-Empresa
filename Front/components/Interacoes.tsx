"use client";
import { useEffect } from "react";
import gsap from "gsap";

// Etiqueta que segue o rato + botões magnéticos com brilho
const ESCONDER_CURSOR = true; // false = mostra também o cursor normal do sistema
export default function Interacoes() {
  useEffect(() => {

    const hover = matchMedia("(hover:hover)").matches;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const cur = document.getElementById("cur");
    const offs: Array<() => void> = [];
    if (hover && cur) {
      if (ESCONDER_CURSOR) document.body.classList.add("nocur");
      gsap.set(cur, { xPercent: -50, yPercent: -50 });
      const cx = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3" }), cy = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3" });
      const mv = (e: MouseEvent) => { cx(e.clientX); cy(e.clientY); };
      const ov = (e: MouseEvent) => {
        const tg = e.target as Element;
        const t = tg.closest<HTMLElement>("[data-cur]");
        if (t) { cur.textContent = t.dataset.cur ?? ""; gsap.to(cur, { width: 84, height: 84, fontSize: 12, duration: 0.4, ease: "power3.out" }); }
        else if (tg.closest("a,button")) { cur.textContent = ""; gsap.to(cur, { width: 44, height: 44, fontSize: 0, duration: 0.4 }); }
        else { cur.textContent = ""; gsap.to(cur, { width: 12, height: 12, fontSize: 0, duration: 0.4 }); }
      };
      addEventListener("mousemove", mv); document.addEventListener("mouseover", ov);
      offs.push(() => {
        removeEventListener("mousemove", mv);
        document.removeEventListener("mouseover", ov);
      });
      document.body.classList.remove("nocur");
    }
    let last: HTMLElement | null = null;
    const reset = (b: HTMLElement | null) => { if (b && b.classList.contains("mag")) gsap.to(b, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,.4)" }); };
    const mm = (e: MouseEvent) => {
      const b = (e.target as Element).closest<HTMLElement>(".mag,.btn");
      if (last && last !== b) reset(last);
      last = b;
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty("--mx", e.clientX - r.left + "px"); b.style.setProperty("--my", e.clientY - r.top + "px");
      if (b.classList.contains("mag") && !reduce) gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 });
    };
    document.addEventListener("mousemove", mm);
    offs.push(() => document.removeEventListener("mousemove", mm));

    return () => offs.forEach((f) => f());
  }, []);
  return <div className="cur" id="cur" />;
}