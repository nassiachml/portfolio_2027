// STATIC_EXPORT=1 (publication sur GitHub Pages) : pages statiques dans out/. Sinon, serveur Next.js habituel.
const isExport = process.env.STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isExport && {
    output: "export",
    trailingSlash: true,
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  }),
  images: {
    ...(isExport && { loader: "custom", loaderFile: "./lib/image-loader.ts" }),
    domains: ['localhost'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

module.exports = nextConfig;

