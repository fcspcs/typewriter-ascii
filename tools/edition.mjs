import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { profileById } from '../src/profiles/index.js';
import { edition } from '../src/core/edition.js';
import { overstrikePdf } from '../src/core/overstrike-pdf.js';

const out = process.argv[2] ?? 'dist';
mkdirSync(out, { recursive: true });
const machine = profileById('olympia-sm7');
for (const [name, patterns, gallery] of [
  ['Abendrot-Galerie', edition, true],
  ['Abendrot-Tippplaene', edition, false],
  ['Abendrot-Winter', [edition[0], edition[4], edition[5]], false],
  ['Abendrot-Tiere', edition.slice(1,4), false],
]) {
  writeFileSync(join(out,name+'.pdf'), overstrikePdf(patterns,machine,undefined,{gallery}), 'latin1');
}
