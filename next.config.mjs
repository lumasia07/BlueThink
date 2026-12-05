/** @type {import('next').NextConfig} */
// On GitHub Pages the site is served from /<repo>. Set BASE_PATH="" for a custom domain.
const basePath = process.env.BASE_PATH ?? (process.env.GITHUB_ACTIONS ? "/BlueThink" : "");

const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
