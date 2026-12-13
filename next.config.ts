import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      { source: "/demos/burger-kingg", destination: "/demos/burger-kingg/index.html" },
      { source: "/demos/typetest", destination: "/demos/typetest/index.html" },
      { source: "/demos/termez", destination: "/demos/termez/index.html" },
      { source: "/demos/termez/3d", destination: "/demos/termez/3d.html" },
      { source: "/demos/spaceedu", destination: "/demos/spaceedu/index.html" },
    ];
  },
};

export default nextConfig;
