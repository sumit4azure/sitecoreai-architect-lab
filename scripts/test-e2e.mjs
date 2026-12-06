import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const host = fileURLToPath(new URL("../apps/rendering-host/", import.meta.url));
const env = { ...process.env, ALDERWELL_DB_PATH: ":memory:" };

for (const [cwd, args] of [
  [host, ["node_modules/next/dist/bin/next", "build"]],
  [root, ["node_modules/@playwright/test/cli.js", "test"]],
]) {
  const result = spawnSync(process.execPath, args, { cwd, env, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
