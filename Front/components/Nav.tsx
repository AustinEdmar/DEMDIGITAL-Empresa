"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { href: "/sobre", label: "Sobre nós" },
  { href: "/#trabalho", label: "Produtos" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/#processo", label: "Como funciona" },
  { href: "/#planos", label: "Planos" },
  { href: "/#faq", label: "FAQ" },
];

export default function Nav() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const home = pathname === "/";

  // guarda a página onde o menu foi aberto: ao mudar de rota, fecha sozinho
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const close = () => setOpenPath(null);

  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    let st: ScrollTrigger | undefined;

    // repõe o menu: mata tweens antigos (ex.: o -120% da home) e limpa estilos inline
    gsap.killTweensOf(nav);
    gsap.set(nav, { clearProps: "transform,opacity" });
    gsap.set(nav, { yPercent: 0, opacity: 1 });

    // se a página abriu com #hash, o menu fica visível até o utilizador mexer no scroll
    window.__navLock = !!location.hash;
    const livre = () => { window.__navLock = false; };
    window.addEventListener("wheel", livre, { passive: true });
    window.addEventListener("touchmove", livre, { passive: true });

    if (home) {
      nav.classList.remove("dark");
      const inDark = () =>
        [...document.querySelectorAll(".svc,.proc,.foot")].some((s) => {
          const r = s.getBoundingClientRect();
          return r.top < 60 && r.bottom > 60;
        });
      st = ScrollTrigger.create({
        start: 80,
        end: 99999,
        onUpdate: (s) => {
          nav.classList.toggle("dark", s.scroll() > innerHeight * 0.8 && !inDark());
          gsap.to(nav, {
            yPercent: !window.__navLock && s.direction === 1 && s.scroll() > 300 ? -120 : 0,
            duration: 0.5,
            ease: "power3.out",
            overwrite: "auto",
          });
        },
      });
    } else {
      // páginas internas: menu sempre visível e em modo escuro (texto navy sobre o céu claro)
      nav.classList.add("dark");
    }

    return () => {
      if (st) st.kill();
      window.removeEventListener("wheel", livre);
      window.removeEventListener("touchmove", livre);
      // ao sair da página, não deixar o menu escondido para a seguinte
      gsap.killTweensOf(nav);
      gsap.set(nav, { clearProps: "transform,opacity" });
    };
  }, [home]);

  // menu mobile: fecha com Escape ou quando se faz scroll fora dele
  useEffect(() => {
    if (!open) return;
    const panel = document.getElementById("menu-mobile");

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    const onScroll = (e: Event) => {
      if (!panel?.contains(e.target as Node)) setOpenPath(null);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onScroll, { passive: true });
    window.addEventListener("touchmove", onScroll, { passive: true });

    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onScroll);
      window.removeEventListener("touchmove", onScroll);
    };
  }, [open]);

  return (
    <nav id="nav" ref={ref} className={home ? "" : "dark"}>
      <Link
        className="logo"
        href="/"
        data-cur="Topo"
        onClick={(e) => {
          close();
          if (location.pathname === "/") {
            e.preventDefault();
            if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 });
            else window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      >
        <Image
          src="/demlogo.png"
          alt="DEM DIGITAL"
          width={160}
          height={50}
          priority
          className="logo-img"
        />
      </Link>

      <div className="links">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href}>{l.label}</Link>
        ))}
      </div>

      <div className="nav-end">
        <Link className="btn white sm mag nav-cta" href="/contacto">
          <span className="bt"><span>Pedir demonstração</span><span>Pedir demonstração</span></span>
          <i className="ar">→</i>
        </Link>

        <button
          type="button"
          className={`burger${open ? " on" : ""}`}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          <span />
          <span />
        </button>
      </div>

      {open && <div className="m-back" onClick={close} aria-hidden="true" />}

      <div id="menu-mobile" className={`m-menu${open ? " on" : ""}`}>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>
        ))}
        <Link className="btn" href="/contacto" onClick={close}>
          <span className="bt"><span>Pedir demonstração</span><span>Pedir demonstração</span></span>
          <i className="ar">→</i>
        </Link>
      </div>
    </nav>
  );
}