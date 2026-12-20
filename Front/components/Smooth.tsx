"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Scroll suave (Lenis) ligado ao ScrollTrigger + âncoras suaves
export default function Smooth() {
  const pathname = usePathname();
  const ultimo = useRef<string | null>(null);

  useIso(() => {
    const lenis = new Lenis({ duration: 1.25, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // fase de captura: impede o <Link> de navegar quando o destino é a mesma página
    const click = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (a.getAttribute("href") === "#") return;
      let u: URL;
      try { u = new URL(a.href, location.href); } catch { return; }
      if (u.origin !== location.origin || u.pathname !== location.pathname || u.search !== location.search) return;
      e.preventDefault();
      e.stopPropagation();
      window.__navLock = true; // enquanto o scroll vem de um link, o menu não se esconde
      const fim = () => { window.__navLock = false; };
      if (u.hash.length > 1) lenis.scrollTo(u.hash, { duration: 1.8, onComplete: fim });
      else lenis.scrollTo(0, { duration: 1.8, onComplete: fim });
    };
    document.addEventListener("click", click, true);

    return () => {
      document.removeEventListener("click", click, true);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // nova rota: volta ao topo, ou vai para o #hash
  useEffect(() => {
    // durante uma transição de página é o PageTransition que trata do scroll e do refresh
    if (document.documentElement.dataset.pt === "1") { ultimo.current = pathname; return; }
    const mudou = ultimo.current !== null && ultimo.current !== pathname;

    ultimo.current = pathname;
    if (!mudou && !location.hash) return;
    const t = setTimeout(() => {
      const id = location.hash.slice(1);
      const el = id ? document.getElementById(id) : null;
      window.__lenis?.scrollTo(el ?? 0, { immediate: true });
      ScrollTrigger.refresh();
    }, 350);
    return () => clearTimeout(t);
  }, [pathname]);

  return null;
}