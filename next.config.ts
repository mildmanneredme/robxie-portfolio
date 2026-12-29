import type { NextConfig } from "next";

// Mild Mannered Studios has its own site. The apps and their store listings still link to the old
// /studio addresses here, so these redirects must stay. Change the address when the studio gets its domain.
const studioSite = "https://mild-mannered-studios.vercel.app";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  redirects: async () => [
    { source: "/studio", destination: studioSite, permanent: false },
    { source: "/studio/:path*", destination: `${studioSite}/:path*`, permanent: false },
  ],
};

export default nextConfig;
