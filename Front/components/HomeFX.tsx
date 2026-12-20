"use client";
import { useEffect, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;
let visto = false;

// Preloader + todas as animações da página inicial
export default function HomeFX() {

  const [skip] = useState(() => visto || (typeof document !== "undefined" && document.documentElement.dataset.pt === "1"));
  useIso(() => {
    const $ = (s: string) => document.querySelector<HTMLElement>(s);
    const $$ = (s: string) => gsap.utils.toArray<HTMLElement>(s);
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const lenis = window.__lenis;
    const pre = $("#pre");
    let tid: ReturnType<typeof setTimeout> | undefined;
    let mm: gsap.MatchMedia | undefined;
    let offMove: (() => void) | undefined;
    let offPt: (() => void) | undefined;

    const ctx = gsap.context(() => {
      /* ---------- entrada do hero ---------- */
      function intro() {
        visto = true;

        if (lenis && document.documentElement.dataset.pt !== "1") lenis.start();
        if (reduce) return;
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from("nav", { yPercent: -120, opacity: 0, duration: 1 })
          .from($$("#h1 .c"), { yPercent: 125, rotate: 7, duration: 1.3, stagger: 0.025 }, 0.05)
          .from(".hero-sub", { y: 24, opacity: 0, duration: 1 }, 0.5)
          .from("#orb", { scale: 0.4, yPercent: 60, opacity: 0, duration: 1.8, ease: "expo.out" }, 0.2)
          .from(".hc", { scale: 0.6, y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: "back.out(1.6)" }, 0.7)
          .from(".cta-row", { y: 50, opacity: 0, duration: 1 }, 0.9);
        $$(".hc").forEach((c, i) => gsap.to(c, { y: i % 2 ? -14 : 14, duration: 2.6 + i * 0.4, repeat: -1, yoyo: true, ease: "sine.inOut" }));
      }

      /* ---------- preloader ---------- */
      if (skip || reduce || !pre) {
        if (pre) pre.style.display = "none";
        if (document.documentElement.dataset.pt === "1") {
          // veio de uma transição: espera que o painel comece a sair
          let t2: ReturnType<typeof setTimeout> | undefined;
          const off = () => { window.removeEventListener("pt:revelar", go); clearTimeout(t2); };
          const go = () => { off(); intro(); };
          t2 = setTimeout(go, 3000);
          window.addEventListener("pt:revelar", go);
          offPt = off;
        } else {
          intro();
        }
      } else {
        if (lenis) lenis.stop();
        const o = { v: 0 };
        gsap.to(o, {
          v: 100, duration: 2.1, ease: "power2.inOut",
          onUpdate: () => {
            const cn = $("#cn"), pb = $("#pb");
            if (cn) cn.textContent = String(Math.round(o.v));
            if (pb) pb.style.width = o.v + "%";
          },
          onComplete: () => {
            gsap.timeline()
              .to(".cnt", { yPercent: -110, opacity: 0, duration: 0.6, ease: "power3.in" })
              .to(pre, { clipPath: "inset(0 0 100% 0)", duration: 1.2, ease: "expo.inOut", onStart: intro }, "-=.1")
              .set(pre, { display: "none" });
          },
        });
        // rede de segurança: o preloader nunca fica preso por cima do site
        tid = setTimeout(() => {
          if (pre.style.display !== "none") { pre.style.display = "none"; if (lenis) lenis.start(); }
        }, 7000);
      }
      if (reduce) return;

      /* ---------- faixa que reage à velocidade do scroll ---------- */
      const tc = $("#tech");
      if (tc) {
        const mq = gsap.to(tc, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
        const sk = gsap.quickTo(tc, "skewX", { duration: 0.4 });
        ScrollTrigger.create({
          onUpdate: (s) => {
            const v = s.getVelocity();
            gsap.to(mq, { timeScale: 1 + Math.min(7, Math.abs(v) / 350), duration: 0.25, overwrite: true });
            gsap.to(mq, { timeScale: 1, duration: 1.2, delay: 0.25 });
            sk(gsap.utils.clamp(-8, 8, v / -250));
          },
        });
      }

      /* ---------- entradas por scroll ---------- */
      $$(".sp").forEach((h) => gsap.from(h.querySelectorAll(".c"), { yPercent: 120, rotate: 5, duration: 1.1, stagger: 0.018, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 86%" } }));
      $$(".rv").forEach((el) => gsap.from(el, { y: 90, opacity: 0, scale: 0.94, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } }));

      /* ---------- esfera: parallax com o rato ---------- */
      const orb = $("#orb");
      if (orb) {
        const mv = (e: MouseEvent) => {
          const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
          gsap.to(orb, { x: x * 40, y: y * 26, rotate: x * 8, duration: 1.2, ease: "power3" });
          gsap.to(".hc", { x: x * -20, duration: 1.4, ease: "power3" });
        };
        addEventListener("mousemove", mv);
        offMove = () => removeEventListener("mousemove", mv);
      }

      /* ---------- saída do hero ---------- */
      const sai = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
      gsap.fromTo(".orb-wrap", { scale: 1, yPercent: 0 }, { scale: 1.18, yPercent: -10, ease: "none", immediateRender: false, scrollTrigger: sai });
      gsap.to("#h1", { yPercent: -25, opacity: 0.2, ease: "none", scrollTrigger: sai });

      /* ---------- palavras gigantes, esfera e rodapé ---------- */
      [["#g1", ".why"], ["#g3", ".plans"]].forEach(([g, t]) => gsap.fromTo(g, { yPercent: 18, scale: 0.9 }, { yPercent: -8, scale: 1.05, ease: "none", scrollTrigger: { trigger: t, start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.fromTo("#g4", { yPercent: 25, scale: 0.85 }, { yPercent: -4, scale: 1, ease: "none", scrollTrigger: { trigger: ".foot", start: "top bottom", end: "center center", scrub: true } });
      gsap.fromTo("#orb2", { yPercent: 55, scale: 0.7, rotate: -20 }, { yPercent: 0, scale: 1, rotate: 0, ease: "none", scrollTrigger: { trigger: ".foot", start: "top bottom", end: "center center", scrub: true } });
      gsap.from(".socials .round", { scale: 0, rotate: -90, stagger: 0.1, duration: 1, ease: "back.out(2)", scrollTrigger: { trigger: ".socials", start: "top 95%" } });
      gsap.from(".big-btn", { y: 60, opacity: 0, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ".big-btn", start: "top 98%" } });
      gsap.to("#gf", { strokeDashoffset: 326.7 * 0.08, duration: 2, ease: "power3.inOut", scrollTrigger: { trigger: ".gauge", start: "top 85%" } });

      /* ---------- desktop: pins e transições ---------- */
      mm = gsap.matchMedia();
      mm.add("(min-width:901px)", () => {
        // 1. o painel central abre até ocupar o ecrã inteiro
        const tl = gsap.timeline({ scrollTrigger: { trigger: "#expand", start: "top top", end: "+=170%", pin: true, scrub: 1 } });
        tl.to(".ex-head", { y: -60, opacity: 0, duration: 0.5 }, 0)
          .to(".exp.side", { flexGrow: 0, opacity: 0, duration: 1 }, 0)
          .to("#exrow", { width: "100vw", height: "100vh", gap: 0, marginTop: 0, duration: 1 }, 0)
          .to(".exp.mid", { flexBasis: "100%", borderRadius: 0, duration: 1 }, 0)
          .to(".exp.mid .ph", { scale: 0.92, yPercent: -4, duration: 1 }, 0)
          .from($$("#exbig .c"), { yPercent: 120, stagger: 0.03, duration: 0.7 }, 0.7);

        // 2. cartões de produto empilhados
        const pj = $$(".proj");
        pj.forEach((c, i) => {
          if (pj[i + 1]) gsap.to(c, { scale: 0.93, "--d": 0.55, ease: "none", scrollTrigger: { trigger: pj[i + 1], start: "top bottom", end: "top 78px", scrub: 0.8 } });
        });

        // 3. serviços: lista fixa que troca o ecrã com clip-path
        const li = $$("#sl li"), vp = $$(".vp");
        let cur = 0, z = 1;
        const go = (i: number) => {
          if (i === cur) return;
          cur = i;
          li.forEach((l, k) => l.classList.toggle("on", k === i));
          const p = vp[i];
          gsap.set(p, { zIndex: ++z });
          gsap.fromTo(p, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.out" });
          gsap.fromTo(p.children, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, delay: 0.2, ease: "power3.out" });
        };
        ScrollTrigger.create({ trigger: ".svc", start: "top top", end: "+=320%", pin: true, onUpdate: (s) => go(Math.min(3, Math.floor(s.progress * 4))) });

        // 4. processo: scroll horizontal
        const tr = $("#track");
        if (!tr) return;
        const fim = () => "+=" + (tr.scrollWidth - innerWidth);
        gsap.to(tr, { x: () => -(tr.scrollWidth - innerWidth), ease: "none", scrollTrigger: { trigger: "#processo", start: "top top", end: fim, pin: true, scrub: 1, invalidateOnRefresh: true } });
        gsap.to("#g2", { xPercent: -30, ease: "none", scrollTrigger: { trigger: "#processo", start: "top top", end: fim, scrub: 1 } });
        gsap.to("#pgi", { scaleX: 1, ease: "none", scrollTrigger: { trigger: "#processo", start: "top top", end: fim, scrub: true } });

        return () => { li.forEach((l, k) => l.classList.toggle("on", k === 0)); };
      });
    });

    const refresh = () => { if (document.documentElement.dataset.pt !== "1") ScrollTrigger.refresh(); };
    window.addEventListener("load", refresh);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);

    return () => {
      clearTimeout(tid);
      window.removeEventListener("load", refresh);
      if (offMove) offMove();
      if (mm) mm.revert();
      ctx.revert();
      if (offPt) offPt();
      if (lenis && document.documentElement.dataset.pt !== "1") lenis.start();
    };
  }, [skip]);

  if (skip) return null;
  return (
    <div className="pre" id="pre">
      <div className="pre-in">
        <span className="lbl">DEM DIGITAL — a carregar</span>
        <div className="cnt"><b id="cn">0</b><em>%</em></div>
        <div className="pb"><i id="pb" /></div>
      </div>
    </div>
  );
}