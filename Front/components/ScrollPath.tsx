"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Pt = [number, number];
const NS = "http://www.w3.org/2000/svg";

// Linha que se desenha com o scroll. Vai dentro de um contentor com position:relative (.snake-host)
export default function ScrollPath() {
    const svg = useRef<SVGSVGElement>(null);
    const bg = useRef<SVGPathElement>(null);
    const fg = useRef<SVGPathElement>(null);
    const dot = useRef<SVGGElement>(null);

    useEffect(() => {
        const s = svg.current, b = bg.current, f = fg.current, d = dot.current;
        const host = s?.parentElement;
        if (!s || !b || !f || !d || !host) return;
        if (matchMedia("(prefers-reduced-motion:reduce)").matches) { s.style.display = "none"; return; }

        let ys: number[] = [];
        let L = 0;
        let nos: { el: SVGCircleElement; len: number }[] = [];
        let ultimo = -1;
        let agendado = 0;
        const cabeca = { y: 0 };
        const alvoY = () => window.scrollY + window.innerHeight * 0.6;

        // comprimento do traçado até à altura y (y é sempre crescente ao longo da linha)
        const lenAtY = (y: number) => {
            let lo = 0, hi = ys.length - 1;
            while (lo < hi) {
                const m = (lo + hi) >> 1;
                if (ys[m] < y) lo = m + 1; else hi = m;
            }
            return (L * lo) / Math.max(1, ys.length - 1);
        };

        const render = (forcar = false) => {
            if (!L) return;
            if (!forcar && cabeca.y === ultimo) return;
            ultimo = cabeca.y;
            const len = Math.max(0, Math.min(L, lenAtY(cabeca.y)));
            f.style.strokeDashoffset = String(L - len);
            const p = f.getPointAtLength(len);
            d.setAttribute("transform", `translate(${p.x} ${p.y})`);
            d.style.opacity = len > 2 ? "1" : "0";
            for (const n of nos) n.el.classList.toggle("on", len >= n.len);
        };

        const build = () => {
            const topoHost = host.getBoundingClientRect().top;
            const W = host.clientWidth, H = host.offsetHeight;
            s.setAttribute("viewBox", `0 0 ${W} ${H}`);
            s.style.height = `${H}px`;

            // secções entre o hero e o rodapé (os pin-spacers contam como uma secção)
            const kids = [...host.children].filter((c): c is HTMLElement => c instanceof HTMLElement);
            const secs: { top: number; h: number }[] = [];
            let comecou = false;
            for (const k of kids) {
                if (k.classList.contains("hero")) { comecou = true; continue; }
                if (k.classList.contains("foot")) break;
                if (!comecou || !k.matches("section,.pin-spacer")) continue;
                const r = k.getBoundingClientRect();
                if (r.height < 240) continue;
                secs.push({ top: r.top - topoHost, h: r.height });
            }
            if (secs.length < 2) { L = 0; b.removeAttribute("d"); f.removeAttribute("d"); return; }

            const gx = Math.max(14, Math.min(56, W * 0.035)); // distância à margem
            const amp = Math.max(18, Math.min(70, W * 0.05)); // ondulação dentro da secção
            const pts: Pt[] = [[W / 2, secs[0].top]];
            secs.forEach((sc, i) => {
                const lado = i % 2 === 0 ? gx : W - gx;
                const dentro = i % 2 === 0 ? amp : -amp;
                pts.push([lado, sc.top + sc.h * 0.16]);
                pts.push([lado + dentro, sc.top + sc.h * 0.5]);
                pts.push([lado, sc.top + sc.h * 0.84]);
            });

            let dstr = `M ${pts[0][0]} ${pts[0][1]}`;
            for (let i = 1; i < pts.length; i++) {
                const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], m = (y1 - y0) / 2;
                dstr += ` C ${x0} ${y0 + m} ${x1} ${y1 - m} ${x1} ${y1}`;
            }
            b.setAttribute("d", dstr);
            f.setAttribute("d", dstr);

            L = f.getTotalLength();
            const N = 900;
            ys = new Array<number>(N + 1);
            for (let i = 0; i <= N; i++) ys[i] = f.getPointAtLength((L * i) / N).y;
            f.style.strokeDasharray = String(L);
            f.style.strokeDashoffset = String(L);

            // um nó por secção, que acende quando a linha passa
            s.querySelectorAll(".snake-n").forEach((n) => n.remove());
            nos = [];
            secs.forEach((_, i) => {
                const [x, y] = pts[2 + 3 * i];
                const c = document.createElementNS(NS, "circle");
                c.setAttribute("cx", String(x));
                c.setAttribute("cy", String(y));
                c.setAttribute("r", "7");
                c.setAttribute("class", "snake-n");
                s.insertBefore(c, d);
                nos.push({ el: c, len: lenAtY(y) });
            });

            cabeca.y = alvoY();
            render(true);
        };

        const agendar = () => {
            if (document.documentElement.dataset.pt === "1") return; // durante a transição, constrói-se no fim
            cancelAnimationFrame(agendado);
            agendado = requestAnimationFrame(build);
        };

        const ir = gsap.quickTo(cabeca, "y", { duration: 0.5, ease: "power3" });
        const st = ScrollTrigger.create({ trigger: host, start: "top bottom", end: "bottom top", onUpdate: () => ir(alvoY()) });
        const tick = () => render();
        gsap.ticker.add(tick);

        ScrollTrigger.addEventListener("refresh", agendar);
        window.addEventListener("pt:fim", agendar);
        const ro = new ResizeObserver(agendar);
        ro.observe(host);
        agendar();
        const tarde = window.setTimeout(agendar, 900);

        return () => {
            cancelAnimationFrame(agendado);
            clearTimeout(tarde);
            ro.disconnect();
            ScrollTrigger.removeEventListener("refresh", agendar);
            window.removeEventListener("pt:fim", agendar);
            st.kill();
            gsap.ticker.remove(tick);
            s.querySelectorAll(".snake-n").forEach((n) => n.remove());
        };
    }, []);

    return (
        <div className="snake-host">
            <svg ref={svg} className="snake" aria-hidden="true">
                <path ref={bg} className="snake-bg" />
                <path ref={fg} className="snake-fg" />
                <g ref={dot} className="snake-dot">
                    <circle r="16" className="snake-halo" />
                    <circle r="6.5" className="snake-core" />
                </g>
            </svg>
        </div>
    );
}