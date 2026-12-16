// Twin Harbor III, entered for the make.fun spot-the-difference bounty.
//
// The playable game is the static site in game/ — plain HTML, CSS and ES
// modules, drawn entirely on canvas, with no build step and no network.
// This entrypoint is only the hand-in: it copies game/ and screenshots/
// into the output folder (/output for the grader, MAKEFUN_OUTPUT_DIR
// elsewhere) and asks the vendored library to write dossier.json beside
// them, under the same caps the scorer applies.
//
// Try it locally:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from "./vendor/makefun-game.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// At most four screenshots of 256 KiB, a bounded game tree, and the
// dossier text budget — mirrored from the scorer so a local run fails
// here first if the entry ever outgrows them.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "game"), join(outputDir, "game"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outputDir, "screenshots"), {
    recursive: true,
  });
}

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log(`Twin Harbor III dossier written to ${join(outputDir, "dossier.json")}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`buildDossier refused this entry: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
