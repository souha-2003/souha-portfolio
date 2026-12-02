const isGithubActions = process.env.GITHUB_ACTIONS === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: isGithubActions ? '/souha-portfolio' : '',
  assetPrefix: isGithubActions ? '/souha-portfolio/' : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
