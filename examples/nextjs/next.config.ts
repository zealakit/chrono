import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@zealakit/chrono-react"],
  // The engine is linked from outside the repo (`link:../../../ui-engine`), so
  // Turbopack needs the workspace folder as its resolution root.
  turbopack: { root: "../../../" },
};

export default nextConfig;
