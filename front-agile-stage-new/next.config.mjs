/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  compiler: {
    styledComponents: {
      // Enabled by default.
      cssProp: true,
    },
  },
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/***/***",
      },
      {
        protocol: "http",
        hostname: "172.25.51.99",
        pathname: "/storage/**",
      },
      {
        protocol: "http",
        hostname: "172.19.148.62",
        pathname: "/storage/**",
      },
      {
        protocol: "https",
        hostname: "api.catalogue-pole-formation-uimm-champagne-ardenne.fr",
        pathname: "/storage/**",
      },
      {
        protocol: "https",
        hostname: "catalogue-api.formation-industries-ca.fr",
        pathname: "/storage/**",
      },
    ],
  },
  env: {
    NEXT_API_DOMAIN: process.env.NEXT_API_DOMAIN,
  },
};

export default nextConfig;
