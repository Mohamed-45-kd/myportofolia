import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/skills", destination: "/#skills", permanent: false },
      { source: "/projects", destination: "/#projects", permanent: false },
      { source: "/projects/:slug", destination: "/#projects", permanent: false },
      { source: "/services", destination: "/#services", permanent: false },
      { source: "/journey", destination: "/#experience", permanent: false },
      { source: "/experience", destination: "/#experience", permanent: false },
      { source: "/education", destination: "/#about", permanent: false },
      { source: "/achievements", destination: "/#experience", permanent: false },
      { source: "/stories", destination: "/#projects", permanent: false },
      { source: "/gallery", destination: "/#gallery", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/mission", destination: "/#about", permanent: false },
    ];
  },
};

export default nextConfig;
