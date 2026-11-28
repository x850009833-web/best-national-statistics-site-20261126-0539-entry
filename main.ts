// China in Numbers — the entrypoint handed to the grader.
//
// This program runs in a fresh container with no network: it copies the
// site (app/) and the screenshots (screenshots/) from this repository into
// /output, then writes /output/dossier.json with the make.fun dossier
// library from vendor/makefun-frontend.ts, exactly as the gate expects it.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The program runs twice and both runs must write the same bytes. Nothing
// here depends on the clock, the environment or any file outside this
// repository, so the two runs are byte-identical by construction.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The repository root: the directory this file lives in.
const here = fileURLToPath(new URL('.', import.meta.url));
// The grader's output directory, or the local stand-in.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });

// The site itself: plain static files, no build step.
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });

// The screenshots, first by name being the cover.
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The dossier the judge reads, built with the same limits the gate
// enforces: at most 4 screenshots of 256 KiB, app/ at most 993 files and
// 16 MiB, and the dossier text capped at 160 KiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
