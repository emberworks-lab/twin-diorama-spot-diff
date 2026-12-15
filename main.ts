// Twin Diorama — hand-in program (Node 22, standard library only).
//
// The entry itself is one offline page at game/index.html: six pairs of
// hand-drawn miniature rooms with 5-10 registered differences each.
// This program stages that page plus the four screenshots into the
// output folder and lets the vendored make.fun library assemble
// dossier.json from exactly those bytes.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const gamePage = join(here, 'game', 'index.html');
if (!existsSync(gamePage)) {
  console.error('twin-diorama: game/index.html is missing — nothing to hand in');
  process.exit(1);
}
const shotsDir = join(here, 'screenshots');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort()
  : [];
for (const shot of shots) {
  const bytes = statSync(join(shotsDir, shot)).size;
  if (bytes >= 262144) {
    console.error(`twin-diorama: screenshots/${shot} is ${bytes} bytes, over the 262144 cap`);
    process.exit(1);
  }
}

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
if (shots.length > 0) {
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
}

// The same caps the bounty gate enforces, so a local run fails exactly
// where the scorer would.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(
    `twin-diorama: staged game/index.html (${statSync(gamePage).size} bytes) ` +
      `+ ${shots.length} screenshot(s); dossier.json is ${dossier.length} bytes -> ${outDir}`,
  );
} catch (err) {
  if (err instanceof DossierError) {
    console.error('twin-diorama: dossier refused: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
