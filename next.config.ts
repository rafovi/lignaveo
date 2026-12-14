import type { NextConfig } from "next";

// Для GitHub Pages: NEXT_PUBLIC_BASE_PATH=/lignaveo. Для Vercel — пусто.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  images: { unoptimized: true },
  // Кнопка «N» Next.js видна только в режиме разработки — прячем
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
