import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/sprintkit',
  images: { unoptimized: true },
};

export default nextConfig;
