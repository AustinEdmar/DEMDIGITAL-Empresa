import Btn from "@/components/Btn";

export default function NotFound() {
    return (
        <main className="pg2">
            <div className="wrap" style={{ textAlign: "center", paddingTop: 60 }}>
                <h1 style={{ fontSize: "clamp(80px,16vw,200px)" }}>404</h1>
                <p style={{ margin: "8px 0 28px" }}>Esta página não existe.</p>
                <Btn href="/" cls="mag">Voltar ao início</Btn>
            </div>
        </main>
    );
}