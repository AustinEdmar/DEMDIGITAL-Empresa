// node scripts/css-nao-usado.mjs
import fs from "node:fs";
import path from "node:path";

const CSS = "app/globals.css";
const PASTAS = ["app", "components", "lib"];
const DA_LIB = new Set(["lenis", "lenis-smooth", "lenis-stopped", "lenis-scrolling"]); // classes que o Lenis põe no <html>

const ficheiros = (d) =>
    fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
        const p = path.join(d, e.name);
        return e.isDirectory() ? ficheiros(p) : /\.(tsx?|jsx?)$/.test(e.name) ? [p] : [];
    });

const codigo = PASTAS.filter((p) => fs.existsSync(p)).flatMap(ficheiros).map((f) => fs.readFileSync(f, "utf8")).join("\n");
const palavras = new Set(codigo.match(/[A-Za-z0-9_-]+/g));

const branco = (m) => m.replace(/[^\n]/g, " "); // apaga o texto mas mantém as linhas
const css = fs.readFileSync(CSS, "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, branco)
    .replace(/"(?:[^"\\]|\\.)*"/g, '""')
    .replace(/@(tailwind|import)[^;]*;/g, branco);

const linhaDe = (i) => css.slice(0, i).split("\n").length;

// classes e ids usados nos seletores
const seletores = new Map();
for (const m of css.matchAll(/([^{}]+)\{/g)) {
    const sel = m[1];
    if (sel.trim().startsWith("@")) continue;
    const lead = sel.length - sel.trimStart().length;
    for (const c of sel.matchAll(/[.#]([A-Za-z_][\w-]*)/g)) {
        if (!seletores.has(c[0])) seletores.set(c[0], new Set());
        seletores.get(c[0]).add(linhaDe(m.index + lead));
    }
}
const sobras = [...seletores].filter(([k]) => !palavras.has(k.slice(1)) && !DA_LIB.has(k.slice(1)));

// variáveis CSS e keyframes
const defs = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
const varsSobra = [...defs].filter((v) => !new RegExp(`var\\(\\s*${v}(?![\\w-])`).test(css) && !codigo.includes(v));
const anims = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);
const animSobra = anims.filter((n) => css.split(n).length - 1 < 2 && !codigo.includes(n));

console.log(sobras.length ? "Seletores que não aparecem em nenhum .tsx/.ts:" : "Nenhum seletor por usar.");
for (const [k, l] of sobras) console.log(`  ${k.padEnd(24)} linha ${[...l].join(", ")}`);
if (varsSobra.length) console.log("\nVariáveis nunca usadas:", varsSobra.join(", "));
if (animSobra.length) console.log("Keyframes nunca usados:", animSobra.join(", "));
console.log("\nÉ uma sugestão: confirme antes de apagar. Nomes curtos (k, g, x, s…) aparecem no código como variáveis, por isso nunca são listados.");