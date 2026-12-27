#!/usr/bin/env node
/**
 * Fetch & download sound effects (SFX) from Openverse API (free, no key needed).
 *
 * Usage:
 *   node fetch_openverse_sfx.mjs --query "wooden door open" --out public/sfx --name door_open_1
 *
 * Options:
 *   --query <text>          Search keywords (English works best) [required]
 *   --out <dir>             Output directory (default: public/sfx)
 *   --name <basename>       Output filename without extension (default: sanitized query)
 *   --license <csv>         Allowed licenses (default: cc0,by)
 *   --max-duration <sec>    Skip results longer than N seconds
 *   --limit <n>             Number of candidates to fetch (default: 5)
 *   --dry-run               Print matching candidates without downloading
 */

import fs from "node:fs";
import path from "node:path";

function parseArgs(argv) {
  const args = {
    out: "public/sfx",
    license: "cc0,by",
    limit: 5,
    dryRun: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    if (key === "--dry-run") {
      args.dryRun = true;
    } else if (key === "--query") {
      args.query = argv[++i];
    } else if (key === "--out") {
      args.out = argv[++i];
    } else if (key === "--name") {
      args.name = argv[++i];
    } else if (key === "--license") {
      args.license = argv[++i];
    } else if (key === "--max-duration") {
      args.maxDuration = Number(argv[++i]);
    } else if (key === "--limit") {
      args.limit = Number(argv[++i]);
    } else if (key === "--help" || key === "-h") {
      args.help = true;
    }
  }
  return args;
}

function sanitizeName(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 48);
}

function inferExtension(url, contentType, fallback = "mp3") {
  if (contentType) {
    if (contentType.includes("mpeg") || contentType.includes("mp3")) return "mp3";
    if (contentType.includes("wav")) return "wav";
    if (contentType.includes("ogg")) return "ogg";
    if (contentType.includes("flac")) return "flac";
    if (contentType.includes("mp4") || contentType.includes("m4a")) return "m4a";
  }
  const cleanUrl = (url || "").split("?")[0];
  const ext = path.extname(cleanUrl).replace(".", "").toLowerCase();
  if (["mp3", "wav", "ogg", "flac", "m4a"].includes(ext)) return ext;
  return fallback;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.query) {
    console.log(
      'Usage: node fetch_openverse_sfx.mjs --query "footsteps tile" [--out public/sfx] [--name step_1] [--license cc0,by] [--max-duration 5] [--limit 5] [--dry-run]'
    );
    process.exit(args.help ? 0 : 1);
  }

  const params = new URLSearchParams({
    q: args.query,
    page_size: String(Math.max(1, Math.min(20, args.limit))),
    license: args.license,
  });

  const apiUrl = `https://api.openverse.org/v1/audio/?${params.toString()}`;
  const res = await fetch(apiUrl, {
    headers: { "User-Agent": "bloku-style-sfx-fetcher/1.0" },
  });

  if (!res.ok) {
    console.error(`Openverse API error: HTTP ${res.status} ${res.statusText}`);
    process.exit(1);
  }

  const data = await res.json();
  let results = Array.isArray(data.results) ? data.results : [];

  if (Number.isFinite(args.maxDuration)) {
    const maxMs = args.maxDuration * 1000;
    results = results.filter((r) => !r.duration || r.duration <= maxMs);
  }

  results = results.filter((r) => Boolean(r.url));

  if (results.length === 0) {
    console.error(`No matching SFX found on Openverse for query="${args.query}" (license=${args.license}).`);
    process.exit(2);
  }

  if (args.dryRun) {
    console.log(
      JSON.stringify(
        results.map((r) => ({
          id: r.id,
          title: r.title,
          creator: r.creator,
          license: r.license,
          durationMs: r.duration,
          filetype: r.filetype,
          url: r.url,
          landingUrl: r.foreign_landing_url,
        })),
        null,
        2
      )
    );
    return;
  }

  // Prefer CC0 first if present
  results.sort((a, b) => (a.license === "cc0" ? -1 : 0) - (b.license === "cc0" ? -1 : 0));

  const outDir = path.resolve(args.out);
  fs.mkdirSync(outDir, { recursive: true });
  const baseName = args.name ? sanitizeName(args.name) : sanitizeName(args.query);

  let chosen = null;
  let audioBuffer = null;
  let ext = "mp3";

  for (const item of results) {
    try {
      const audioRes = await fetch(item.url, {
        headers: { "User-Agent": "bloku-style-sfx-fetcher/1.0" },
      });
      if (!audioRes.ok) continue;
      const buf = Buffer.from(await audioRes.arrayBuffer());
      if (buf.length < 256) continue;
      chosen = item;
      audioBuffer = buf;
      ext = inferExtension(item.url, audioRes.headers.get("content-type"), item.filetype || "mp3");
      break;
    } catch {
      // Try next candidate
    }
  }

  if (!chosen || !audioBuffer) {
    console.error("Failed to download any matching SFX candidate.");
    process.exit(3);
  }

  const audioPath = path.join(outDir, `${baseName}.${ext}`);
  const metaPath = path.join(outDir, `${baseName}.meta.json`);
  fs.writeFileSync(audioPath, audioBuffer);

  const meta = {
    query: args.query,
    id: chosen.id,
    title: chosen.title,
    creator: chosen.creator || "Unknown",
    license: chosen.license,
    licenseUrl: chosen.license_url || "",
    source: chosen.source || "",
    landingUrl: chosen.foreign_landing_url || "",
    durationMs: chosen.duration || null,
    file: path.relative(process.cwd(), audioPath).replace(/\\/g, "/"),
    downloadedAt: new Date().toISOString(),
  };

  fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));
  console.log(JSON.stringify(meta, null, 2));
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
