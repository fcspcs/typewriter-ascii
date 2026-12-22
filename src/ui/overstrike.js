import { sheetGrid } from '../core/machine.js';
import { edition } from '../core/edition.js';
import { prints } from '../core/prints.js';
import { ribbonPlan, actions, overlay, shade } from '../core/overstrike.js';
import { postcards } from '../core/postcards.js';
import { overstrikePdf } from '../core/overstrike-pdf.js';
import { downloadPdf } from '../core/pdf.js';

export function wireOverstrikes(app) {
  const el = id => document.getElementById(id);
  const dialog = el('stackEditor'), source = el('stackSource');
  const pattern = el('stackPattern'), layer = el('stackLayer');
  const grid = el('stackGrid'), info = el('stackInfo'), step = el('stackStep');
  const pdf = el('stackPdf'), error = el('stackError');
  const designs = [...edition, ...prints, ...postcards, { title: 'Blank drawing', source: '' }];
  const histories = designs.map(() => []);
  const current = () => pattern.selectedIndex;
  const history = () => histories[current()];
  const series = () => current() < edition.length ? edition :
    current() < edition.length + prints.length ? prints : postcards;
  const red = el('stackRed');
  const zoom = el('stackZoom');
  const redKeys = designs.map(d => d.redKeys ?? '');
  const drafts = designs.map(d => d.source);
  const option = (select, text) => {
    const node = document.createElement('option');
    node.textContent = text;
    select.append(node);
  };
  for (const [label, items] of [['Abendrot',edition], ['Prints',prints], ['Postcards',postcards], ['Custom',designs.slice(-1)]]) {
    const group = document.createElement('optgroup');
    group.label = label;
    items.forEach(item => option(group,item.title));
    pattern.append(group);
  }
  source.value = drafts[0];
  red.value = redKeys[0];

  function render() {
    grid.replaceChildren();
    red.disabled = !app.machine.twoColour;
    grid.style.aspectRatio = 'auto';
    error.textContent = step.textContent = '';
    el('stackGallery').disabled = pdf.disabled = layer.disabled = el('stackShade').disabled = true;
    el('stackImport').disabled = !app.motif.length || app.ghost;
    el('stackUndo').disabled = !history().length;
    el('stackBook').disabled = current() === designs.length - 1;
    let plan;
    try {
      plan = ribbonPlan(source.value, app.machine, app.chosen, red.value);
    } catch (e) {
      info.textContent = e.message;
      return;
    }
    const { rows, width, dx, dy, strikes, spaces, backs, depth } = plan;
    info.textContent = `${app.machine.name} · ${width} × ${rows.length} · ` +
      `${(width*dx).toFixed(1)} × ${(rows.length*dy).toFixed(1)} mm · ` +
      `${strikes} strikes, ${spaces} spaces, ${backs} backspaces`;
    if (plan.redCount) info.textContent += ` · ${plan.redCount} red cells`;
    const room = sheetGrid(app.paper,app.machine);
    if (width > room.cols || rows.length > room.rows) {
      info.textContent += ` · Exceeds ${app.paper.name} (${room.cols} × ${room.rows}). Choose larger paper before typing.`;
    }
    const view = Math.max(0, layer.selectedIndex);
    layer.replaceChildren();
    option(layer, 'All strikes');
    option(layer, 'Keys in order');
    for (let i=1; i<=depth; i++) option(layer, 'Strike ' + i);
    layer.selectedIndex = view <= depth + 1 ? view : 0;
    el('stackGallery').disabled = layer.disabled = pdf.disabled = el('stackShade').disabled = false;
    const keys = layer.selectedIndex === 1;
    grid.classList.toggle('stackKeys',keys);
    grid.style.setProperty('--cell',(100/width)+'cqw');
    grid.style.gridTemplateColumns = `repeat(${width}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${rows.length}, 1fr)`;

    zoom.parentElement.hidden = keys;
    const minWidth = zoom.checked ? width*14 : 0;
    grid.style.width = keys ? `${width*36}px` : `clamp(${minWidth}px,100%,${width*22}px)`;
    grid.style.aspectRatio = keys ? String(width / rows.length) : String(width * dx / (rows.length * dy));
    step.textContent = 'Select a cell for its typing sequence.';
    const large = rows.length*width > 200;
    grid.style.display = large ? 'block' : 'grid';
    if (large) {
      grid.style.aspectRatio = 'auto';
      return sheetPreview(grid,plan,layer.selectedIndex,(r,c)=>{
        const cell = rows[r][c];
        if (cell) source.setSelectionRange(cell.start,cell.end);
        step.textContent = `Row ${r+1}, column ${c+1} · ` +
          (!cell ? 'End of line' : cell.marks === ' ' ? 'Space' : (cell.red ? 'Red · ' : '') + actions(cell.marks));
      });
    }
    rows.forEach((row,r) => row.forEach(({ marks, start, end, red }, c) => {
      const button = document.createElement('button');
      button.style.gridArea = `${r+1} / ${c+1}`;
      button.style.width = '100%';
      if (red) button.style.color = 'var(--red)';
      const instructions = `Row ${r+1}, column ${c+1} · ` +
        (marks === ' ' ? 'Space' : (red ? 'Red · ' : '') + actions(marks));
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
  function edit(next) {
    if (next !== drafts[current()]) {
      history().push(drafts[current()]);
      if (history().length > 40) history().shift();
      drafts[current()] = next;
    }
    if (source.value !== next) source.value = next;
    render();
  }
  source.oninput = () => edit(source.value);
  el('stackUndo').onclick = () => {
    source.value = drafts[current()] = history().pop();
    render();
  };
  el('stackImport').onclick = () => {
    pattern.selectedIndex = designs.length-1;
    red.value = redKeys[current()] = '';
    layer.selectedIndex = 0;
    const raw = app.motif.join('\n');
    // The picture converter can use dead accents. A layer needs an advancing key.
    const substitute = ["'",'.'].find(k => app.chosen.has(k));
    const advancing = app.machine.id === 'olympia-sm7' && substitute
      ? raw.replace(/[´`]/g,substitute) : raw;
    edit(advancing);
    if (raw !== advancing) info.textContent += ` · Replaced accent keys with “${substitute}”.`;
  };
  el('stackShade').onclick = () => {
    try {
      edit(shade(source.value,app.machine,app.chosen,app.atlas));
    } catch (e) { error.textContent = e.message; }
  };
  el('stackMerge').onclick = () => {
    try {
      edit(overlay(source.value,el('stackExtra').value,app.machine,app.chosen));
      el('stackExtra').value = '';
    } catch (e) { error.textContent = e.message; }
  };
  pattern.onchange = () => {
    source.value = drafts[pattern.selectedIndex];
    red.value = redKeys[current()];
    layer.selectedIndex = 0;
    render();
  };
  layer.onchange = render;
  zoom.onchange = render;
  red.oninput = () => {
    redKeys[current()] = red.value;
    render();
  };
  function save(designs, name, gallery = false) {
    error.textContent = '';
    try {
      downloadPdf(overstrikePdf(designs, app.machine, app.chosen, {gallery}), name);
    } catch (e) {
      error.textContent = e.message;
    }
  }
  function exportDrawing(gallery) {
    const original = designs[pattern.selectedIndex];
    const unchanged = source.value === original.source && red.value === (original.redKeys ?? '');
    const drawing = unchanged ? original : { source: source.value, redKeys: red.value };
    save([drawing], gallery ? 'art-print.pdf' : 'overstrike.pdf', gallery);
  }
  pdf.onclick = () => exportDrawing(false);
  el('stackGallery').onclick = () => exportDrawing(true);
  el('stackBook').onclick = () => save(series(), series() === edition ? 'abendrot.pdf' : series() === prints ? 'druckgrafik.pdf' : 'weihnachtspost.pdf');
}

// One SVG text run per row and layer keeps full sheets responsive.
// Explicit x positions prevent font advances from shifting later columns.
function sheetPreview(grid, plan, view, select) {
  const { rows, width, dx, dy, depth } = plan;
  const keys = view === 1;
  const w = keys ? 36 : 12, h = keys ? 32 : w*dy/dx;
  const ns = 'http://www.w3.org/2000/svg';
  function svgNode(name, attrs) {
    const node = document.createElementNS(ns,name);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
    return node;
  }
  const svg = svgNode('svg', {
    viewBox: `0 0 ${width*w} ${rows.length*h}`, width:'100%', tabindex:0,
    'aria-label':'Select a cell with the arrow keys or pointer',
    'font-family':'Courier New, monospace', 'font-size':keys ? 12 : 19,
    'text-anchor':'middle', fill:'currentColor',
  });
  const cursor = svgNode('rect',{width:w,height:h,fill:'var(--mark)',visibility:'hidden'});
  svg.append(cursor);
  const positions = Array.from({length:width},(_,i)=>(i+.5)*w).join(' ');
  rows.forEach((row,r) => {
    const y = r*h+h/2+(keys ? 4 : 6);
    if (keys) {
      // Only create text for inked cells. Spaces use a small square.
      row.forEach(({marks,red},c)=>{
        const t = svgNode('text',{x:(c+.5)*w,y});
        if (red) t.setAttribute('fill','var(--red)');
        t.textContent = marks === ' ' ? '□' : marks;
        svg.append(t);
      });
    } else {
      for (let i=0;i<depth;i++) {
        if (view && i!==view-2) continue;
        for (const colour of plan.redCount ? [false,true] : [false]) {
          const text = row.map(({marks,red})=>red===colour ? marks[i] ?? ' ' : ' ').join('');
          if (!text.trim()) continue;
          const t = svgNode('text',{x:positions,y,style:'white-space:pre'});
          if (colour) t.setAttribute('fill','var(--red)');
          t.textContent = text;
          svg.append(t);
        }
      }
    }
  });
  let col=0, line=0;
  function show(c,r) {
    col = Math.max(0, Math.min(width-1,c));
    line = Math.max(0, Math.min(rows.length-1,r));
    cursor.setAttribute('x',col*w);
    cursor.setAttribute('y',line*h);
    cursor.setAttribute('visibility','visible');
    select(line,col);
  }
  svg.onclick = e => {
    const pt = new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    show(Math.floor(pt.x/w),Math.floor(pt.y/h));
  };
  svg.onkeydown = e => {
    const move = {ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
    if (!move) return;
    e.preventDefault();
    show(col+move[0],line+move[1]);
    cursor.scrollIntoView({block:'nearest',inline:'nearest'});
  };
  grid.append(svg);
}
