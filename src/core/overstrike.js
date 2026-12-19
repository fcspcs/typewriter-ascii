import { charset, cellWidthMm, cellHeightMm } from './machine.js';
import { inkWeights } from './ink.js';

// A cell owns its strikes in typing order. The brackets never reach the
// carriage. Keep the source span so clicking a preview cell selects its keys.
export function planOverstrikes(source, machine, chosen = new Set(charset(machine))) {
  const keys = new Set(charset(machine).filter(k => chosen.has(k)));
  const lines = source.replace(/\r\n?/g, '\n').trimEnd().split('\n');
  let offset = 0, width = 0, strikes = 0, spaces = 0, backs = 0, depth = 1;
  const rows = lines.map((line, r) => {
    const row = [];
    const fail = why => { throw Error(`Row ${r + 1}, column ${row.length + 1}. ${why}`); };
    const text = line.replace(/ +$/, '');
    for (let i = 0; i < text.length;) {
      const start = offset + i;
      let marks = text[i++];
      if (marks === '[') {
        const end = text.indexOf(']', i);
        if (end < 0) fail('Close the stack with ].');
        marks = text.slice(i, end);
        i = end + 1;
        if (!/^[^\s[\]]{2,4}$/.test(marks)) fail('Put 2 to 4 keys inside each stack.');
        if (!machine.backspace) fail('This machine needs a backspace key.');
      } else if (marks === ']') fail('Unexpected ].');
      if (marks === ' ') spaces++;
      else {
        for (const key of marks) {
          if (!keys.has(key)) fail(`Key “${key}” is unavailable. Check Characters.`);
          if ('´`'.includes(key) && machine.id === 'olympia-sm7')
            fail('Use advancing keys only. Accent keys may stay in place.');
        }
        strikes += marks.length;
        backs += marks.length - 1;
        depth = Math.max(depth, marks.length);
      }
      row.push({ marks, start, end: offset + i });
    }
    width = Math.max(width, row.length);
    offset += line.length + 1;
    return row;
  });
  if (!strikes) throw Error('Type a motif or choose a pattern.');
  return { rows, width, strikes, spaces, backs, depth, machine,
    dx: cellWidthMm(machine), dy: cellHeightMm(machine) };
}

// Each inked key advances one column. No backspace after the last key.
export function actions(marks, back = 'Backspace') {
  return [...marks].join(' ' + back + ' ');
}

// Add a transparent, top-left aligned layer to an existing drawing.
// Each row retains its own length. An empty cell never erases earlier ink.
export function overlay(base, addition, machine, chosen) {
  const lower = base.trim() ? planOverstrikes(base,machine,chosen).rows : [];
  const upper = planOverstrikes(addition,machine,chosen).rows;
  const lines = [];
  for (let r=0; r<Math.max(lower.length,upper.length); r++) {
    const a = lower[r] ?? [], b = upper[r] ?? [];
    let line = '';
    for (let c=0; c<Math.max(a.length,b.length); c++) {
      const keys = (a[c]?.marks.trim() ?? '') + (b[c]?.marks.trim() ?? '');
      if (keys.length>4) throw Error(`Row ${r+1}, column ${c+1}. More than four strikes.`);
      line += keys.length>1 ? '['+keys+']' : keys || ' ';
    }
    lines.push(line);
  }
  const result = lines.join('\n');
  planOverstrikes(result,machine,chosen);
  return result;
}

// Use the same ink measurements as image conversion. Leave the highlights
// alone, hatch midtones and apply a second crossing stroke in the shadows.
export function shade(source, machine, chosen, atlas) {
  const { rows } = planOverstrikes(source,machine,chosen);
  const weight = inkWeights(atlas);
  const palette = [...'X=+/M'].filter(k => chosen.has(k) && charset(machine).includes(k));
  let changed = false;
  const layer = rows.map(row => row.map(({marks}) => {
    const density = Math.max(...[...marks].map(weight));
    const n = Math.min(4-marks.length, density >= .78 ? 2 : density >= .42 ? 1 : 0);
    const extra = palette.filter(k => !marks.includes(k)).slice(0,n).join('');
    if (extra) changed = true;
    return extra.length>1 ? '['+extra+']' : extra || ' ';
  }).join('')).join('\n');
  if (!changed) throw Error('No eligible shadows. Try a darker drawing or add a layer by hand.');
  return overlay(source,layer,machine,chosen);
}

// Colour belongs to the whole cell. A second strike stays on the same ribbon
// half. Keeping this metadata out of the source preserves column offsets.
export function ribbonPlan(source, machine, chosen, redKeys = '') {
  const plan = planOverstrikes(source, machine, chosen);
  const keys = new Set(machine.twoColour ? redKeys : '');
  plan.redCount = 0;
  for (const row of plan.rows) {
    for (const cell of row) {
      cell.red = cell.marks !== ' ' && keys.has(cell.marks[0]);
      if (cell.red) plan.redCount++;
    }
  }
  return plan;
}
