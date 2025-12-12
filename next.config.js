// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,

//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: 'd1gnelo9urr3zj.cloudfront.net',
//         pathname: '/**',
//       },
//     ],
//   },
// };

// export default nextConfig;


// import createNextIntlPlugin from 'next-intl/plugin';

// const withNextIntl = createNextIntlPlugin();

// const nextConfig = {
//   output: 'export',
// };

// export default withNextIntl(nextConfig);
const createNextIntlPlugin = require('next-intl/plugin');
const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

module.exports = withNextIntl(nextConfig);








