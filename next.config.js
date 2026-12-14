/** @type {import("next").NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },

  async redirects() {
    return [
      // /packages was the services and pricing page. It is gone, but it was in
      // the sitemap and is linked from elsewhere, so send its traffic to the
      // pipeline section rather than serving a 404.
      {
        source: "/packages",
        destination: "/#pipeline",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
