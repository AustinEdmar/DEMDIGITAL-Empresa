import { Fragment, type ElementType, type CSSProperties } from "react";

type Parte = string | { t: string; cls?: string };
type Props = { parts: Parte[]; as?: ElementType; className?: string; id?: string; style?: CSSProperties };

// Divide o texto em palavras (.w) e letras (.c), como o split() do projecto original,
// mas já no JSX (evita mexer no DOM do React). "\n" = <br>.
export default function Split({ parts, as: Tag = "span", ...rest }: Props) {
  return (
    <Tag {...rest}>
      {parts.map((p, i) => {
        if (p === "\n") return <br key={i} />;
        const t = typeof p === "string" ? p : p.t;
        const cls = typeof p === "string" ? undefined : p.cls;
        const inner = t.split(/(\s+)/).filter(Boolean).map((tok, j) =>
          /^\s+$/.test(tok) ? " " : (
            <span className="w" key={j}>{[...tok].map((ch, k) => <span className="c" key={k}>{ch}</span>)}</span>
          )
        );
        return cls ? <span className={cls} key={i}>{inner}</span> : <Fragment key={i}>{inner}</Fragment>;
      })}
    </Tag>
  );
}
