import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { profileById } from '../src/profiles/index.js';
import { prints } from '../src/core/prints.js';
import { overstrikePdf } from '../src/core/overstrike-pdf.js';

const out = process.argv[2] ?? 'dist';
mkdirSync(out, { recursive: true });
const machine = profileById('olympia-sm7');
for (const [name, patterns, gallery] of [
  ['Druckgrafik', prints, false],
  ['Galerie', prints, true],
  ['Winterdrucke', prints.filter((_,i)=>[0,3,4].includes(i)), false],
  ['Naturdrucke', prints.filter((_,i)=>[1,2,5].includes(i)), false],
]) {
  writeFileSync(join(out,name+'.pdf'), overstrikePdf(patterns,machine,undefined,{gallery}), 'latin1');
}
