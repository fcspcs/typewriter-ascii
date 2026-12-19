import assert from 'node:assert/strict';
import { profileById } from '../src/profiles/index.js';
import { planOverstrikes, actions, overlay, shade } from '../src/core/overstrike.js';
import { overstrikePdf, typingPages } from '../src/core/overstrike-pdf.js';
import { postcards } from '../src/core/postcards.js';

const sm7 = profileById('olympia-sm7');
const plan = source => planOverstrikes(source,sm7);
const p = plan('  [OX+-]A   \r\n\r\n[+x]  ');
assert.deepEqual([p.width,p.rows.length,p.depth], [4,3,4]);
assert.deepEqual([p.strikes,p.spaces,p.backs], [7,2,4]);
assert.deepEqual(p.rows[0][2], { marks:'OX+-', start:2, end:8 });
assert.equal(actions('OX+-','R'),'O R X R + R -');
assert.equal(actions('a'),'a');
assert.equal(plan('[Oo]'.repeat(10)).width,10);
for (const bad of ['', '[x', ']', '[]', '[ ]', '[a ]', '[a]', '[12345]',
                   '[x0]', '[[]]', '´']) {
  assert.throws(() => plan(bad));
}
assert.throws(() => planOverstrikes('[Oo]',sm7,new Set(['o'])), /unavailable/);
assert.throws(() => planOverstrikes('[Oo]',{...sm7,backspace:false}),/backspace/);
for (const motif of postcards) {
  const { rows, width, strikes, spaces, backs } = plan(motif.source);
  assert(width<=10 && rows.length<=10 && backs>0);
  assert.equal(strikes+spaces-backs,rows.flat().length);
  for (const cell of rows.flat()) {
    assert.equal(motif.source.slice(cell.start,cell.end),
      cell.marks.length===1 ? cell.marks : '['+cell.marks+']');
  }
}
const book = overstrikePdf(postcards,sm7);
assert(book.includes('/Count ' + (postcards.length + 1) + ' '));
assert(book.includes('O R X R + R -'));
const single = overstrikePdf([{source:'[Ox]'}],sm7);
assert(single.includes('/Count 1 '));
const points = [...single.matchAll(/([\d.]+ [\d.]+) Tm \([Ox]\) Tj/g)];
assert.equal(points.length,4);
assert.equal(points[0][1],points[1][1]);
assert.equal(points[2][1],points[3][1]);
console.log('Overstrike plans, postcard patterns and PDF coordinates passed.');

import { prints } from '../src/core/prints.js';
import { charset } from '../src/core/machine.js';
const keys = new Set(charset(sm7));
assert.equal(overlay('A [OX]\n B',' x+\n M',sm7),'Ax[OX+]\n [BM]');
assert.equal(overlay('','\n A',sm7),'\n A');
assert.throws(()=>overlay('[OX+-]','M',sm7),/four strikes/);
assert.equal(shade('M .', sm7, keys), '[MX=] .');
assert.throws(()=>shade('...',sm7,keys),/No eligible/);
const full = plan(('A'.repeat(81)+'[o+]\n').repeat(70));
assert.equal(full.width,82);
assert.equal(full.rows.length,70);
for (const drawing of [full, plan('A\n\n B'), plan('[o+]'.repeat(740)), ...prints.map(m=>plan(m.source))]) {
  const stitched = drawing.rows.map(()=>[]);
  for (const page of typingPages(drawing)) {
    assert(page.length<=28);
    for (const {r,start,cells,last} of page) {
      assert(cells.length<=24);
      assert.equal(stitched[r].length,start);
      stitched[r].push(...cells);
      assert.equal(last,stitched[r].length===drawing.rows[r].length);
    }
  }
  assert.deepEqual(stitched,drawing.rows);
}
assert(overstrikePdf(prints,sm7,keys,{gallery:true}).includes('/Count 6 '));
assert(overstrikePdf(prints,sm7,keys).includes('/Count 19 '));
console.log('Full sheets, overlays, automatic shading and wrapped instructions passed.');
