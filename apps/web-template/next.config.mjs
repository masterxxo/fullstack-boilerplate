/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Workspace packages are shipped as TS source — compiled by Next.
  transpilePackages: ["@repo/ui", "@repo/auth", "@repo/shared", "@repo/db"],
  // Node-only dependencies kept out of the server bundle.
  serverExternalPackages: ["pg"],
  eslint: {
    // Linting runs as a separate task (turbo run lint), not during build.
    ignoreDuringBuilds: true,
  },
  webpack: (config) => {
    // Allows resolving ".js" imports from node16 packages to ".ts" files.
    config.resolve.extensionAlias = {
      ".js": [".ts", ".tsx", ".js", ".jsx"],
      ".mjs": [".mts", ".mjs"],
    };
    return config;
  },
};

export default nextConfig;
