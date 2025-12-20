// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   eslint: { ignoreDuringBuilds: true },
//   typescript: { ignoreBuildErrors: true },
//   images: { unoptimized: true },
//   output: 'export',    // required for static export
//   basePath: '',        // leave empty unless deploying in subfolder
//   assetPrefix: '/',    // keep leading slash
//   trailingSlash: false,
// };

// module.exports = nextConfig;


/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { 
    ignoreDuringBuilds: true,
  },
  typescript: { 
    ignoreBuildErrors: true,
  },
  images: { 
    unoptimized: true,
  },
  // output: 'export',
  // basePath: '',
  // assetPrefix: '/',
  // trailingSlash: false,
  // skipTrailingSlashRedirect: true,
};

module.exports = nextConfig;

