/**
 * Next.js does not copy `public/` or `.next/static/` into `.next/standalone/`.
 * The standalone server (`node .next/standalone/server.js`) chdirs into that
 * directory and serves both from there, so without this step every CSS, JS,
 * icon and manifest request returns 404 and the app renders unstyled with the
 * hydration spinner stuck forever.
 *
 * This runs automatically after `next build` via the `postbuild` script.
 */
import { cpSync, existsSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(projectRoot, ".next");
const standaloneDir = join(distDir, "standalone");

if (!existsSync(join(standaloneDir, "server.js"))) {
  throw new Error(
    `[prepare-standalone] ${join(standaloneDir, "server.js")} not found. ` +
      `Is "output: standalone" enabled in next.config.ts?`,
  );
}

const copies = [
  {
    from: join(distDir, "static"),
    to: join(standaloneDir, ".next", "static"),
    required: true,
  },
  {
    from: join(projectRoot, "public"),
    to: join(standaloneDir, "public"),
    required: false,
  },
];

for (const { from, to, required } of copies) {
  if (!existsSync(from)) {
    if (required) {
      throw new Error(`[prepare-standalone] required directory missing: ${from}`);
    }
    continue;
  }

  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
  console.log(`[prepare-standalone] copied ${from} -> ${to}`);
}
