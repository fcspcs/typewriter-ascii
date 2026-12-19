import { planOverstrikes, actions } from '../core/overstrike.js';
import { postcards } from '../core/postcards.js';
import { overstrikePdf } from '../core/overstrike-pdf.js';
import { downloadPdf } from '../core/pdf.js';

export function wireOverstrikes(app) {
  const el = id => document.getElementById(id);
  const dialog = el('stackEditor'), source = el('stackSource');
  const pattern = el('stackPattern'), layer = el('stackLayer');
  const grid = el('stackGrid'), info = el('stackInfo'), step = el('stackStep');
  const pdf = el('stackPdf'), error = el('stackError');
  const designs = [...postcards, { title: 'Blank postcard', source: '' }];
  const drafts = designs.map(d => d.source);
  const option = (select, text) => {
    const node = document.createElement('option');
    node.textContent = text;
    select.append(node);
  };
  designs.forEach(d => option(pattern, d.title));
  source.value = drafts[0];

  function render() {
    grid.replaceChildren();
    error.textContent = step.textContent = '';
    pdf.disabled = layer.disabled = true;
    let plan;
    try {
      plan = planOverstrikes(source.value, app.machine, app.chosen);
    } catch (e) {
      info.textContent = e.message;
      return;
    }
    const { rows, width, dx, dy, strikes, spaces, backs, depth } = plan;
    info.textContent = `${app.machine.name} · ${width} × ${rows.length} · ` +
      `${(width*dx).toFixed(1)} × ${(rows.length*dy).toFixed(1)} mm · ` +
      `${strikes} strikes, ${spaces} spaces, ${backs} backspaces`;
    const view = Math.max(0, layer.selectedIndex);
    layer.replaceChildren();
    option(layer, 'All strikes');
    option(layer, 'Keys in order');
    for (let i=1; i<=depth; i++) option(layer, 'Strike ' + i);
    layer.selectedIndex = view <= depth + 1 ? view : 0;
    layer.disabled = pdf.disabled = false;
    grid.style.gridTemplateColumns = `repeat(${width}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${rows.length}, 1fr)`;
    grid.style.aspectRatio = String(width * dx / (rows.length * dy));
    grid.style.width = `min(100%, ${width * 28}px)`;
    step.textContent = 'Select a cell for its typing sequence.';
    rows.forEach((row,r) => row.forEach(({ marks, start, end }, c) => {
      const button = document.createElement('button');
      button.style.gridArea = `${r+1} / ${c+1}`;
      button.style.width = '100%';
      const instructions = `Row ${r+1}, column ${c+1} · ` +
        (marks === ' ' ? 'Space' : actions(marks));
      button.setAttribute('aria-label',instructions);
      button.title = instructions;
      button.onclick = () => {
        source.setSelectionRange(start,end);
        step.textContent = instructions;
        grid.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
        button.setAttribute('aria-pressed','true');
      };
      if (layer.selectedIndex === 1) {
        button.textContent = marks === ' ' ? '□' : marks;
        button.style.fontSize = marks.length > 2 ? '10px' : '14px';
      } else {
        const shown = layer.selectedIndex ? marks[layer.selectedIndex-2] ?? '' : marks;
        for (const key of shown) {
          const glyph = document.createElement('span');
          glyph.textContent = key;
          button.append(glyph);
        }
      }
      grid.append(button);
    }));
  }

  el('openStacks').onclick = () => {
    render();
    dialog.showModal();
  };
  el('closeStacks').onclick = () => dialog.close();
  source.oninput = () => {
    drafts[pattern.selectedIndex] = source.value;
    render();
  };
  pattern.onchange = () => {
    source.value = drafts[pattern.selectedIndex];
    layer.selectedIndex = 0;
    render();
  };
  layer.onchange = render;
  function save(designs, name) {
    error.textContent = '';
    try {
      downloadPdf(overstrikePdf(designs, app.machine, app.chosen), name);
    } catch (e) {
      error.textContent = e.message;
    }
  }
  pdf.onclick = () => {
    const original = designs[pattern.selectedIndex];
    const current = source.value === original.source ? original : { source: source.value };
    save([current], 'overstrike.pdf');
  };
  el('stackBook').onclick = () => save(postcards, 'weihnachtspost.pdf');
}
