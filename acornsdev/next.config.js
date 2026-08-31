/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Add remote hosts here if you load images from a CMS or external URL,
    // e.g. remotePatterns: [{ protocol: 'https', hostname: 'images.yourcms.com' }]
    remotePatterns: [],
  },
};

module.exports = nextConfig;
