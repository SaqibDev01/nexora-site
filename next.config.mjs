/** @type {import('next').NextConfig} */
const nextConfig = {
  // Emit a static HTML site to `out/` → deploys to Cloudflare Pages as pure
  // static files (no server needed; content comes from the bundled content.json).
  output: "export",
  reactStrictMode: true,
  images: {
    // `output: export` has no server to run Next's image optimizer, so images
    // are served as-is (remote Pexels/Unsplash URLs still load directly).
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      // Cover images uploaded through the admin, served by the backend.
      { protocol: "http", hostname: "localhost", port: "5000" },
      { protocol: "http", hostname: "127.0.0.1", port: "5000" },
    ],
  },
};

export default nextConfig;
