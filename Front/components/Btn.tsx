import Link from "next/link";

export default function Btn({ href, children, cls = "" }: { href: string; children: string; cls?: string }) {
    return (
        <Link className={`btn ${cls}`.trim()} href={href}>
            <span className="bt"><span>{children}</span><span>{children}</span></span><i className="ar">→</i>
        </Link>
    );
}