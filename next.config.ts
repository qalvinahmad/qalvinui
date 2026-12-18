import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/** Joins CSP directives into a single header value. */
const csp = (directives: Record<string, string[]>) =>
  Object.entries(directives)
    .map(([name, values]) => [name, ...values].join(" "))
    .join("; ");

// The docs site is statically rendered, so inline scripts (Next's bootstrap,
// next-themes) are allowed with 'unsafe-inline' rather than per-request nonces.
const siteCsp = csp({
  "default-src": ["'self'"],
  "script-src": ["'self'", "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : [])],
  "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
  "font-src": ["'self'", "data:", "https://fonts.gstatic.com"],
  "img-src": [
    "'self'",
    "data:",
    "blob:",
    "https://images.unsplash.com",
    "https://github.com",
    "https://avatars.githubusercontent.com",
    "https://ferf1mheo22r9ira.public.blob.vercel-storage.com",
  ],
  "media-src": ["'self'", "blob:", "data:"],
  "connect-src": ["'self'", ...(isDev ? ["ws:"] : [])],
  "worker-src": ["'self'", "blob:"],
  // The 3D components embed same-origin scene pages from /3d-scenes.
  "frame-src": ["'self'"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'self'"],
});

// The standalone 3D scene pages load their own libraries and media from CDNs.
const sceneCsp = csp({
  "default-src": ["'self'"],
  "script-src": [
    "'self'",
    "'unsafe-inline'",
    "'unsafe-eval'",
    "https://cdn.tailwindcss.com",
    "https://cdnjs.cloudflare.com",
    "https://cdn.jsdelivr.net",
    "https://unpkg.com",
    "https://code.iconify.design",
  ],
  "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
  "font-src": ["'self'", "data:", "https://fonts.gstatic.com"],
  "img-src": ["'self'", "data:", "blob:", "https://ublctyddhtbgaersvxxb.supabase.co"],
  "media-src": ["'self'", "blob:", "https://ublctyddhtbgaersvxxb.supabase.co"],
  "connect-src": [
    "'self'",
    "https://unpkg.com",
    "https://ublctyddhtbgaersvxxb.supabase.co",
    "https://api.iconify.design",
    "https://api.simplesvg.com",
    "https://api.unisvg.com",
  ],
  "worker-src": ["'self'", "blob:"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'self'"],
});

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    // The voice-glow demo asks for the microphone; the 3D scenes read device motion.
    value:
      "camera=(), geolocation=(), payment=(), usb=(), microphone=(self), accelerometer=(self), gyroscope=(self)",
  },
  ...(isDev
    ? []
    : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]),
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ferf1mheo22r9ira.public.blob.vercel-storage.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [...securityHeaders, { key: "Content-Security-Policy", value: siteCsp }],
      },
      {
        // Later entries override earlier ones for the same header key.
        source: "/3d-scenes/:path*",
        headers: [{ key: "Content-Security-Policy", value: sceneCsp }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/docs/components/thinking-orb", destination: "/docs/ui/thinking-orb", permanent: true },
      { source: "/docs/components/metal-fx", destination: "/docs/ui/metal-fx", permanent: true },
      { source: "/docs/components/sticky-slides", destination: "/docs/ui/sticky-slides", permanent: true },
      { source: "/docs/components/img-fx", destination: "/docs/ui/img-fx", permanent: true },
      { source: "/docs/components/border-beam", destination: "/docs/ui/border-beam", permanent: true },
      { source: "/docs/components/voice-glow", destination: "/docs/ui/voice-glow", permanent: true },
      { source: "/docs/components/liquid-gooey", destination: "/docs/ui/liquid-gooey", permanent: true },
    ];
  },
};

export default nextConfig;
