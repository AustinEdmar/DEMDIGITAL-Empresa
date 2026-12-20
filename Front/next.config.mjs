// next.config.mjs
const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

// autoriza o next/image a carregar as imagens guardadas pela API (/storage/…)
const padroes = [];
try {
    const u = new URL(api);
    padroes.push({
        protocol: u.protocol.replace(":", ""),
        hostname: u.hostname,
        ...(u.port ? { port: u.port } : {}),
        pathname: "/storage/**",
    });
} catch {
    // URL inválido: sem imagens remotas
}

/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'standalone',

    images: { remotePatterns: padroes },
};

export default nextConfig;