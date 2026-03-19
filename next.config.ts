import type { NextConfig } from "next";

const outputMode = process.env.NEXT_OUTPUT_MODE;
const isStaticExport = outputMode === "export";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const isUserOrOrgPages = repository.endsWith(".github.io");
const pagesBasePath = repository && !isUserOrOrgPages ? `/${repository}` : "";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : "standalone",
  images: {
    unoptimized: isStaticExport,
  },
  trailingSlash: isStaticExport,
  basePath: isStaticExport ? pagesBasePath : undefined,
  assetPrefix: isStaticExport && pagesBasePath ? `${pagesBasePath}/` : undefined,
};

export default nextConfig;
