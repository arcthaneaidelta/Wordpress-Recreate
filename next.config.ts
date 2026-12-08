import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/boat-tours/two-hour-boat-tour-bangkok",
        destination: "/tours/two-hour-boat-tour-bangkok",
        permanent: true,
      },
      {
        source: "/boat-tours/private-sunset-boat-tour-bangkok",
        destination: "/tours/private-sunset-boat-tour-bangkok",
        permanent: true,
      },
      {
        source: "/boat-tours/three-hour-boat-tour-bangkok",
        destination: "/tours/three-hour-boat-tour-bangkok",
        permanent: true,
      },
      {
        source: "/boat-tours/private-canal-temple-tour-bangkok",
        destination: "/tours/private-canal-temple-tour-bangkok",
        permanent: true,
      },
      {
        source: "/boat-tours/three-hour-canal-boat-tour-weekends",
        destination: "/tours/three-hour-canal-boat-tour-weekends",
        permanent: true,
      },
      {
        source: "/boat-tours/four-hour-boat-tour-bangkok",
        destination: "/tours/four-hour-boat-tour-bangkok",
        permanent: true,
      },
      {
        source: "/boat-tours/one-hour-boat-tour-bangkok",
        destination: "/tours/one-hour-boat-tour",
        permanent: true,
      },
      {
        source: "/tours/one-hour-boat-tour-bangkok",
        destination: "/tours/one-hour-boat-tour",
        permanent: true,
      },
      {
        source: "/tours/two-hours-boat-tour",
        destination: "/tours/two-hour-boat-tour-bangkok",
        permanent: true,
      },
      {
        source: "/tours/three-hours-boat-tour",
        destination: "/tours/three-hour-boat-tour-bangkok",
        permanent: true,
      },
      {
        source: "/tours/four-hours-boat-tour",
        destination: "/tours/four-hour-boat-tour-bangkok",
        permanent: true,
      },
      {
        source: "/packages-and-prices",
        destination: "/boat-tours",
        permanent: true,
      },
      {
        source: "/shop",
        destination: "/boat-tours",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
