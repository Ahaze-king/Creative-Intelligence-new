/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/Creative-Intelligence-new",
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
