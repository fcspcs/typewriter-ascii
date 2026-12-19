/** Run with node tools/postcards.mjs <directory> to reproduce the three A4 guides. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { profileById } from '../src/profiles/index.js';
import { postcards } from '../src/core/postcards.js';
import { overstrikePdf } from '../src/core/overstrike-pdf.js';

const out = process.argv[2] ?? 'dist';
mkdirSync(out, { recursive: true });
const machine = profileById('olympia-sm7');
for (const [name, patterns] of [
  ['Ueberdruck-Weihnachtspost', postcards],
  ['Sterne-und-Muster', postcards.slice(0, 6)],
  ['Wintergeschichten', postcards.slice(6)],
]) {
  writeFileSync(join(out, name + '.pdf'), overstrikePdf(patterns, machine), 'latin1');
}
