import { cp, mkdir, realpath, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = await realpath(join(dirname(fileURLToPath(import.meta.url)), ".."));
const buildDirectory = await realpath(join(projectRoot, "dist"));
await mkdir(join(projectRoot, ".netlify"), { recursive: true });
const stagingParent = await realpath(join(projectRoot, ".netlify"));
if (relative(projectRoot, stagingParent) !== ".netlify") {
  throw new Error("Staging directory must stay inside the project.");
}
const stagingDirectory = join(stagingParent, "staging");
await rm(stagingDirectory, { recursive: true, force: true });
await cp(buildDirectory, stagingDirectory, { recursive: true });
await writeFile(join(stagingDirectory, "_headers"), "/*\n  X-Robots-Tag: noindex, nofollow\n");
