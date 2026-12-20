"use client";
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Props = { children: ReactNode; label: string; auto?: number; className?: string };

export default function Carousel({ children, label, auto = 0, className = "" }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const pausa = useRef(false);
    const [s, setS] = useState({ prev: false, next: false, pages: 1, page: 0 });

    const update = useCallback(() => {
        const el = ref.current;
        if (!el) return;
        const max = el.scrollWidth - el.clientWidth;
        const pages = max > 4 ? Math.ceil(el.scrollWidth / el.clientWidth) : 1;
        const page = max > 4 ? Math.round((el.scrollLeft / max) * (pages - 1)) : 0;
        setS({ prev: el.scrollLeft > 4, next: el.scrollLeft < max - 4, pages, page });
    }, []);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        update();
        el.addEventListener("scroll", update, { passive: true });
        const ro = new ResizeObserver(update);
        ro.observe(el);
        return () => { el.removeEventListener("scroll", update); ro.disconnect(); };
    }, [update, children]);

    const go = (dir: 1 | -1) => {
        const el = ref.current;
        if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
    };
    const goPage = (i: number) => {
        const el = ref.current;
        if (!el) return;
        const max = el.scrollWidth - el.clientWidth;
        el.scrollTo({ left: (i / (s.pages - 1)) * max, behavior: "smooth" });
    };

    // Autoplay opcional (pausa ao passar o rato, com foco, separador oculto ou "reduzir movimento")
    useEffect(() => {
        if (!auto) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const id = setInterval(() => {
            const el = ref.current;
            if (!el || pausa.current || document.hidden) return;
            const max = el.scrollWidth - el.clientWidth;
            if (max <= 4) return;
            if (el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
            else go(1);
        }, auto);
        return () => clearInterval(id);
    }, [auto]);

    return (
        <div
            className={`car ${className}`}
            onMouseEnter={() => (pausa.current = true)}
            onMouseLeave={() => (pausa.current = false)}
            onFocus={() => (pausa.current = true)}
            onBlur={() => (pausa.current = false)}
        >
            <div className="car-track" ref={ref} role="region" aria-roledescription="carrossel" aria-label={label} tabIndex={0}>
                {Children.map(children, (c) => <div className="car-item">{c}</div>)}
            </div>

            {s.pages > 1 && (
                <div className="car-ctl">
                    <button type="button" onClick={() => go(-1)} disabled={!s.prev} aria-label="Anterior">←</button>
                    <div className="car-dots">
                        {Array.from({ length: s.pages }, (_, i) => (
                            <button type="button" key={i} className={i === s.page ? "on" : ""} onClick={() => goPage(i)} aria-label={`Ir para a página ${i + 1}`} />
                        ))}
                    </div>
                    <button type="button" onClick={() => go(1)} disabled={!s.next} aria-label="Seguinte">→</button>
                </div>
            )}
        </div>
    );
}