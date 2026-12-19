import { charset, cellWidthMm, cellHeightMm } from './machine.js';

// A cell owns its strikes in typing order. The brackets never reach the
// carriage. Keep the source span so clicking a preview cell selects its keys.
export function planOverstrikes(source, machine, chosen = new Set(charset(machine))) {
  const keys = new Set(charset(machine).filter(k => chosen.has(k)));
  const lines = source.replace(/\r\n?/g, '\n').trimEnd().split('\n');
  if (lines.length > 10) throw Error('Use at most 10 lines.');
  let offset = 0, width = 0, strikes = 0, spaces = 0, backs = 0, depth = 1;
  const rows = lines.map((line, r) => {
    const row = [];
    const fail = why => { throw Error(`Row ${r + 1}, column ${row.length + 1}. ${why}`); };
    const text = line.replace(/ +$/, '');
    for (let i = 0; i < text.length;) {
      if (row.length === 10) fail('Use at most 10 columns.');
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
