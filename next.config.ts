import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const isDev = process.env.NODE_ENV === "development";

// Déploiements de prévisualisation Vercel uniquement (jamais la production) :
// la barre d'outils Vercel (commentaires, etc.) se charge depuis vercel.live.
// Sources documentées par Vercel : https://vercel.com/docs/vercel-toolbar/managing-toolbar
// (section « Using a Content Security Policy »).
const isVercelPreview = process.env.VERCEL_ENV === "preview";
const toolbar = (sources: string) => (isVercelPreview ? ` ${sources}` : "");

// Politique de sécurité du contenu : le site ne charge rien de l'extérieur
// (polices auto-hébergées par next/font, aucun script tiers, aucun cookie).
// 'unsafe-inline' est nécessaire car Next.js injecte de petits scripts et
// styles directement dans les pages ; 'unsafe-eval' uniquement en développement.
// À REVOIR quand la boutique (Stripe, etc.) sera ajoutée : il faudra autoriser
// leurs domaines (script-src, frame-src, connect-src).
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${toolbar("https://vercel.live")}`,
  `style-src 'self' 'unsafe-inline'${toolbar("https://vercel.live")}`,
  `img-src 'self' data: blob:${toolbar("https://vercel.live https://vercel.com")}`,
  `font-src 'self'${toolbar("https://vercel.live https://assets.vercel.com")}`,
  `connect-src 'self'${toolbar("https://vercel.live wss://ws-us3.pusher.com")}`,
  ...(isVercelPreview ? ["frame-src 'self' https://vercel.live"] : []),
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
    value: "camera=(), microphone=(), geolocation=()",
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
