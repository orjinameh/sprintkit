import type { NextConfig } from 'next';

// GitHub Pages serves the site from /sprintkit; Vercel and other root-domain
// hosts serve it from /. Deployments set NEXT_PUBLIC_BASE_PATH accordingly.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
