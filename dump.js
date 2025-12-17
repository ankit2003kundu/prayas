#!/usr/bin/env node
/*
  Dump only the client/ source files into a single TXT file.

  Usage:
    node dump-client.js [outputFile]

  Defaults:
    outputFile: client-code.txt

  Notes:
  - Walks only the ./client directory.
  - Skips common heavy/generated folders and binary assets.
  - Skips .env files by default to avoid leaking secrets.
*/

const fs = require("fs");
const fsp = fs.promises;
const path = require("path");

const abcd = "client";

const repoRoot = process.cwd();
const targetRoot = path.join(repoRoot, abcd);
const outputFile = `${abcd}.txt`;

// Directories to ignore while walking
const IGNORE_DIRS = new Set([
  "data",
  "node_modules",
  "dist",
  "build",
  ".next",
  ".cache",
  "out",
  "coverage",
  "tmp",
  "logs",
  ".turbo",
  ".pnpm-store",
  ".yarn",
  ".parcel-cache",
]);

// File globs/extensions to skip (binary or very large assets)
const BINARY_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  ".svg",
  ".ico",
  ".bmp",
  ".mp3",
  ".wav",
  ".ogg",
  ".flac",
  ".m4a",
  ".mp4",
  ".mov",
  ".avi",
  ".mkv",
  ".webm",
  ".pdf",
  ".zip",
  ".gz",
  ".bz2",
  ".7z",
  ".rar",
  ".woff",
  ".woff2",
  ".ttf",
  ".eot",
  ".exe",
  ".dll",
  ".pdb",
  ".bin",
]);

// Files to skip by exact/basename patterns
const SKIP_BASENAMES = new Set([".DS_Store"]);

// Skip dotenv files by default (avoid secrets)
function isDotEnvLike(name) {
  return name === ".env" || name.startsWith(".env.");
}

function looksBinaryByExtension(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return BINARY_EXTENSIONS.has(ext);
}

async function* walk(dir) {
  const entries = await fsp.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relPath = path.relative(repoRoot, fullPath);

    if (entry.isDirectory()) {
      if (IGNORE_DIRS.has(entry.name)) continue;
      // Skip hidden directories like .vscode, .idea by default
      if (entry.name.startsWith(".") && entry.name !== ".github") continue;
      yield* walk(fullPath);
    } else if (entry.isFile()) {
      if (SKIP_BASENAMES.has(entry.name)) continue;
      if (isDotEnvLike(entry.name)) continue;
      if (looksBinaryByExtension(entry.name)) continue;
      // Skip extremely large files (>2MB) as a safety valve
      try {
        const stats = await fsp.stat(fullPath);
        if (stats.size > 2 * 1024 * 1024) continue;
      } catch {}
      yield { fullPath, relPath };
    }
  }
}

async function main() {
  // Ensure client directory exists
  try {
    const st = await fsp.stat(targetRoot);
    if (!st.isDirectory()) {
      throw new Error("client is not a directory");
    }
  } catch (e) {
    console.error("Error: ./client directory not found.");
    process.exit(1);
  }

  const outPath = path.isAbsolute(outputFile)
    ? outputFile
    : path.join(repoRoot, outputFile);

  // Ensure previous output is cleared
  try {
    await fsp.unlink(outPath);
  } catch {}

  const outStream = fs.createWriteStream(outPath, { encoding: "utf8" });

  let count = 0;
  for await (const { fullPath, relPath } of walk(targetRoot)) {
    try {
      const content = await fsp.readFile(fullPath, "utf8");
      outStream.write(
        "===== FILE: " + relPath.replace(/\\/g, "/") + " =====\n"
      );
      outStream.write(content);
      if (!content.endsWith("\n")) outStream.write("\n");
      outStream.write("\n");
      count++;
    } catch (err) {
      // If a file can't be read as text, skip it silently
    }
  }

  await new Promise((resolve) => outStream.end(resolve));
  console.log(`Wrote ${count} files into ${path.relative(repoRoot, outPath)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
