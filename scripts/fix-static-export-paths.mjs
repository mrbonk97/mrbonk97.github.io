import { copyFile, readdir } from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";

// Next.js 16.4.6 uses Windows separators in exported segment filenames.
// The client router requests flat filenames, regardless of the build platform.
// https://github.com/vercel/next.js/issues/85374
const outputDirectory = resolve("out");
let correctedFiles = 0;

async function fixSegmentPaths(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = join(directory, entry.name);

    if (entry.isDirectory()) {
      await fixSegmentPaths(source);
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith(".txt")) continue;

    const parts = relative(outputDirectory, source).split(sep);
    const segmentStart = parts.findIndex((part) => part.startsWith("__next."));

    // Linux builds and fixed Next.js releases already produce flat filenames.
    if (segmentStart < 0 || segmentStart === parts.length - 1) continue;

    const destination = join(
      outputDirectory,
      ...parts.slice(0, segmentStart),
      parts.slice(segmentStart).join("."),
    );

    await copyFile(source, destination);
    correctedFiles += 1;
  }
}

await fixSegmentPaths(outputDirectory);
console.log(`Static export: normalized ${correctedFiles} segment file paths.`);
