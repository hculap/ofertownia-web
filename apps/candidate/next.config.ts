import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Pakiety z packages/ trafiają do obrazu tylko wtedy, gdy śledzenie plików startuje z katalogu głównego repozytorium.
  outputFileTracingRoot: path.join(__dirname, "../.."),
  transpilePackages: ["@ofertownia/api-client", "@ofertownia/dev-auth", "@ofertownia/ui"],
  poweredByHeader: false,
  agentRules: false,
};

export default nextConfig;
