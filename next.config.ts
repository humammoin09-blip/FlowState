import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        missing: [
          {
            type: "query",
            key: "launch",
            value: "1",
          },
        ],
        destination: "/landing",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
