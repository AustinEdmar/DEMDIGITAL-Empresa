"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";


gsap.registerPlugin(ScrollTrigger);

const CURVA = 14; // vh de curvatura (tem de coincidir com o CSS)
const SAIDA = 100 + CURVA * 2;
const EASE = "cubic-bezier(.76,0,.24,1)";
const ENTRA = "cubic-bezier(.16,1,.3,1)";
const SAI = "cubic-bezier(.7,0,.84,0)";

const HASH: Record<string, string> = {
    trabalho: "Produtos", sobre: "Sobre nós", processo: "Como funciona", planos: "Planos", faq: "FAQ",
    servicos: "Serviços", problemas: "O que resolvemos", testemunhos: "Testemunhos", parceiros: "Parceiros",
    porque: "Porquê nós", contacto: "Contacto",
};

function nomeDe(u: URL, nomes: Record<string, string>): string {
    const p = u.pathname.replace(/\/$/, "") || "/";
    if (p === "/") return HASH[u.hash.slice(1)] ?? "Início";
    if (p === "/sobre") return "Sobre nós";
    if (p === "/contacto") return "Contacto";
    if (p === "/privacidade") return "Privacidade";
    if (p === "/termos") return "Termos";
    if (p.startsWith("/produto/")) return nomes[p.split("/")[2]] ?? "Produto";
    return "DEM DIGITAL";
}

const frames = (n: number) =>
    new Promise<void>((res) => {
        const f = () => (n-- <= 0 ? res() : requestAnimationFrame(f));
        requestAnimationFrame(f);
    });

// espera que o browser tenha 3 fotogramas seguidos a >25fps (ou até ao limite)
const repouso = (max = 900) =>
    new Promise<void>((res) => {
        const t0 = performance.now();
        let ultimo = t0, calmos = 0;
        const f = (now: number) => {
            calmos = now - ultimo < 40 ? calmos + 1 : 0;
            ultimo = now;
            if (calmos >= 3 || now - t0 > max) return res();
            requestAnimationFrame(f);
        };
        requestAnimationFrame(f);
    });

export default function PageTransition({ nomes }: { nomes: Record<string, string> }) {
    const root = useRef<HTMLDivElement>(null);
    const panel = useRef<HTMLDivElement>(null);
    const topo = useRef<HTMLDivElement>(null);
    const titulo = useRef<HTMLDivElement>(null);
    const ocupado = useRef(false);
    const espera = useRef<(() => void) | null>(null);
    const entrou = useRef<Promise<void>>(Promise.resolve());
    const router = useRouter();
    const pathname = usePathname();
    const nomesRef = useRef(nomes);
    useEffect(() => { nomesRef.current = nomes; }, [nomes]);

    // a página nova já foi montada
    useEffect(() => {
        espera.current?.();
        espera.current = null;
    }, [pathname]);

    useEffect(() => {
        const el = root.current, pn = panel.current, tp = topo.current, t = titulo.current;
        if (!el || !pn || !tp || !t) return;

        const reduzido = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
        const debug = () => { try { return localStorage.getItem("ptdebug") === "1"; } catch { return false; } };

        const limpar = () => {
            [el, ...el.querySelectorAll("*")].forEach((n) => n.getAnimations().forEach((a) => a.cancel()));
        };

        const pintar = (txt: string) => {
            t.textContent = "";
            txt.split(" ").forEach((w, i, a) => {
                const s = document.createElement("span");
                s.className = "pt-w";
                [...w].forEach((ch) => {
                    const c = document.createElement("span");
                    c.className = "pt-c";
                    c.textContent = ch;
                    s.appendChild(c);
                });
                t.appendChild(s);
                if (i < a.length - 1) t.appendChild(document.createTextNode(" "));
            });
        };

        const cobrir = (nome: string) => {
            limpar();
            pintar(nome);
            el.style.visibility = "visible";
            el.style.pointerEvents = "auto";
            const chars = [...t.querySelectorAll<HTMLElement>(".pt-c")];
            const p = pn.animate(
                [{ transform: "translateY(100vh)" }, { transform: `translateY(-${CURVA}vh)` }],
                { duration: 800, easing: EASE, fill: "forwards" },
            );
            tp.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 400, fill: "both" });
            const cs = chars.map((c, i) =>
                c.animate([{ transform: "translateY(115%)" }, { transform: "translateY(0)" }], { duration: 700, delay: 350 + i * 22, easing: ENTRA, fill: "both" }));
            entrou.current = Promise.all(cs.map((a) => a.finished.catch(() => undefined))).then(() => undefined);
            return p.finished.then(() => undefined, () => undefined);
        };

        const revelar = () => {
            const chars = [...t.querySelectorAll<HTMLElement>(".pt-c")];
            const p = pn.animate(
                [{ transform: `translateY(-${CURVA}vh)` }, { transform: `translateY(-${SAIDA}vh)` }],
                { duration: 950, delay: 220, easing: EASE, fill: "forwards" },
            );
            tp.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" });
            chars.forEach((c, i) =>
                c.animate([{ transform: "translateY(0)" }, { transform: "translateY(-115%)" }], { duration: 450, delay: i * 14, easing: SAI, fill: "forwards" }));

            // conteúdo das páginas internas entra enquanto o painel sai
            [...document.querySelectorAll<HTMLElement>(".pg2 > .wrap > *")].forEach((n, i) =>
                n.animate(
                    [{ opacity: 0, transform: "translateY(60px)" }, { opacity: 1, transform: "none" }],
                    { duration: 900, delay: 450 + i * 80, easing: ENTRA, fill: "backwards" },
                ));
            // a animação de entrada da home só arranca quando o painel já está a sair
            window.setTimeout(() => window.dispatchEvent(new Event("pt:revelar")), 300);

            return p.finished.then(() => undefined, () => undefined);
        };

        const ir = async (u: URL) => {
            ocupado.current = true;
            const raiz = document.documentElement;
            raiz.dataset.pt = "1"; // avisa o resto do site de que há uma transição em curso
            const l = window.__lenis;
            l?.stop();
            const m0 = performance.now();
            const marca = (n: string) => { if (debug()) console.info(`[pt] ${n}: ${Math.round(performance.now() - m0)}ms`); };
            const href = u.pathname + u.search + u.hash;
            try {
                router.prefetch(u.pathname + u.search);
                await cobrir(nomeDe(u, nomesRef.current));
                marca("coberto");

                const chegou = new Promise<void>((res) => {
                    espera.current = res;
                    window.setTimeout(res, 4000); // rede de segurança
                });
                router.push(href);
                await chegou;
                marca("página montada");
                await frames(2);

                // ainda tapado: um só recálculo, topo (ou #hash)
                ScrollTrigger.refresh();
                marca("triggers recalculados");
                const alvo = u.hash.length > 1 ? document.getElementById(u.hash.slice(1)) : null;
                l?.start();
                if (l) l.scrollTo(alvo ?? 0, { immediate: true });
                else window.scrollTo(0, 0);
                l?.stop();

                await entrou.current;
                await repouso(900);
                marca("página assentou");
                await revelar();
                marca("revelado");
            } finally {
                limpar();
                el.style.visibility = "hidden";
                el.style.pointerEvents = "none";
                delete raiz.dataset.pt;
                window.dispatchEvent(new Event("pt:fim"));
                l?.start();
                ocupado.current = false;
            }
        };

        const click = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const a = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
            if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
            let u: URL;
            try { u = new URL(a.href, location.href); } catch { return; }
            // mesma página (âncoras, ?query): deixa o Smooth / Link tratarem
            if (u.origin !== location.origin || u.pathname === location.pathname || reduzido()) return;
            e.preventDefault();
            e.stopPropagation();
            if (!ocupado.current) void ir(u);
        };
        document.addEventListener("click", click, true);

        // para navegações feitas por código (ex.: cartões de produto)
        window.__ir = (href: string) => {
            let u: URL;
            try { u = new URL(href, location.href); } catch { return; }
            if (u.origin !== location.origin || u.pathname === location.pathname || reduzido()) { router.push(href); return; }
            if (!ocupado.current) void ir(u);
        };

        return () => {
            document.removeEventListener("click", click, true);
            delete window.__ir;
        };
    }, [router]);

    return (
        <div className="pt" ref={root} aria-hidden="true">
            <div className="pt-panel" ref={panel} />
            <div className="pt-body">
                <div className="pt-top" ref={topo}>
                    <span className="pt-logo">
                        <Image
                            src="/demlogo.png"
                            alt="DEM DIGITAL"
                            width={160}
                            height={50}
                            priority
                            className="logo-img"
                        />
                    </span>
                    <span>Luanda, Angola</span>
                </div>
                <div className="pt-title" ref={titulo} />
            </div>
        </div>
    );
}