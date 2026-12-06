import { fileURLToPath } from "node:url";

/** @type {import("next").NextConfig} */
const config = {
  turbopack: {
    root: fileURLToPath(new URL("../..", import.meta.url)),
  },
  transpilePackages: [
    "@architect-lab/cms-admin",
    "@architect-lab/experience-edge",
    "@architect-lab/shared-types",
  ],
};

export default config;
