/** Static export — deploy the `out/` folder anywhere (Vercel, Netlify, GitHub Pages, cPanel). */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Relative asset paths so the site also works when hosted inside a sub-folder.
  assetPrefix: process.env.NODE_ENV === "production" ? "." : undefined,
};
export default nextConfig;
