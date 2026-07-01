/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    // All imagery ships locally from /public/images — no remote patterns needed.
  },
};

export default nextConfig;
