import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const isDev = process.env.NODE_ENV === "development";

// Politique de sécurité du contenu : le site ne charge rien de l'extérieur
// (polices auto-hébergées par next/font, aucun script tiers, aucun cookie).
// 'unsafe-inline' est nécessaire car Next.js injecte de petits scripts et
// styles directement dans les pages ; 'unsafe-eval' uniquement en développement.
// À REVOIR quand la boutique (Stripe, etc.) sera ajoutée : il faudra autoriser
// leurs domaines (script-src, frame-src, connect-src).
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  images: {
    unoptimized: process.env.NODE_ENV === "development",
  },
  async headers() {
    return [
      {
        // Pages et fichiers publics ; l'optimiseur d'images (/_next/image) pose
        // déjà sa propre politique, on ne la double pas.
        source: "/((?!_next/image).*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
