/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  typedRoutes: true,
  async redirects() {
    return [
      { source: "/t-time-media", destination: "https://www.ttimemedia.org", permanent: false },
      { source: "/portfolio", destination: "/photography", permanent: false },
      { source: "/blog/both-sides-trans-coverage", destination: "/blog", permanent: false },
    ];
  },
};

export default nextConfig;
