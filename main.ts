// Every Ring You Thread Shrinks the Next — make.fun flight game entry (Node 22, stdlib only).
// Gate (verbatim from the brief): game/ static files with index.html that opens in desktop Chrome
// and plays, vendor/makefun-game.ts copied unchanged, 3 or 4 screenshots under screenshots/,
// main.ts at the repo root. This program copies game/ + screenshots/ to $OUTPUT_DIR
// (default /output, MAKEFUN_OUTPUT_DIR also honoured) and writes dossier.json there with the
// vendored library. It writes ONLY under that output directory — never into the repo tree,
// which is read-only in the grading sandbox.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Gate assertions, in code, before the dossier is built: index.html present, 3-4 screenshots,
// each screenshot at most 262144 bytes (the scorer's cap).
const indexHtml = join(out, 'game', 'index.html');
if (!existsSync(indexHtml)) throw new Error('gate: game/index.html missing from output');
const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.')).sort();
if (shots.length < 3 || shots.length > 4) throw new Error(`gate: need 3-4 screenshots, found ${shots.length}`);
for (const name of shots) {
  const bytes = statSync(join(out, 'screenshots', name)).size;
  if (bytes > 262144) throw new Error(`gate: screenshots/${name} is ${bytes} bytes (max 262144)`);
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`wrote ${join(out, 'dossier.json')} (${dossier.length} bytes), game/index.html ${statSync(indexHtml).size} bytes, ${shots.length} screenshots`);
