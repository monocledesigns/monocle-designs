import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.86.94"],
  devIndicators: {
    position: "bottom-right",
  },
  async redirects() {
    return [
      { source: "/concepts", destination: "/process", permanent: false },
      { source: "/commercial", destination: "/work", permanent: false },
      { source: "/residential", destination: "/work", permanent: false },
      { source: "/press", destination: "/", permanent: false },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
}

export default nextConfig
