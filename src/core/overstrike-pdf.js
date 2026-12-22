import { Page, buildPdf } from './pdf.js';
import { planOverstrikes, actions, ribbonPlan } from './overstrike.js';

const pine = [0.07, 0.26, 0.23], berry = [0.63, 0.15, 0.12];
const mist = [0.93, 0.96, 0.95], blush = [0.99, 0.93, 0.89];

// Courier advances 0.6 em. Draw every strike at exactly the same origin.
function impression(page, plan, cx, cy, scale) {
  const { rows, width, dx, dy } = plan;
  const size = dx * scale * 72 / 25.4 / 0.6;
  rows.forEach((row, y) => row.forEach(({ marks, red }, x) => {
    const left = cx + (x - width / 2) * dx * scale;
    const base = cy + (y + 0.5 - rows.length / 2) * dy * scale + dx * scale / 2;
    for (const key of marks) page.text(left, base, key, { size, colour: red ? berry : null });
  }));
}

function guide({ title = 'Überdruck', hint }, plan, number) {
  const { machine } = plan;
  const { width, rows, dx, dy, strikes, spaces, backs } = plan;
  const p = new Page(210, 297);
  const label = (x,y,s,colour = pine) => p.text(x,y,s,{font:'F3',size:10,colour});
  const body = (x,y,s) => p.text(x,y,s,{font:'F1',size:10.5});
  const rule = y => p.line(15,y,195,y,{colour:pine,width:0.8});
  label(15,15,'SCHREIBMASCHINE   /   ÜBERDRUCK     ' + String(number).padStart(2,'0'),berry);
  label(140,15,machine.name.slice(0,25));
  p.text(15,28,title,{font:'F3',size:25,colour:pine});
  const mm = n => n.toFixed(1).replace('.',',');
  label(127,27,`${width} x ${rows.length}    ${mm(dx*width)} x ${mm(dy*rows.length)} mm`);
  rule(33);
  impression(p,plan,49,71,Math.min(2.4,64/(rows.length*dy),62/(width*dx)));
  impression(p,plan,104,68,1);
  label(89,99,'VORSCHAU 1:1');
  label(130,44,'EIN FELD TIPPEN',berry);
  const stacks = [...new Set(rows.flat().map(c=>c.marks).filter(s=>s.length>1))];
  stacks.sort((a,b)=>b.length-a.length);
  if (stacks.length) {
    stacks.slice(0,3).forEach((stack,i) => {
      const y = 55 + i*10;
      p.rect(130,y-5.8,14,8,{colour:blush});
      p.text(137,y,stack,{font:'F3',align:'centre',size:12});
      label(148,y,actions(stack,'R'));
    });
    label(130,85,'R = einmal Rücktaste',berry);
    body(130,92,'Nach der letzten Taste geht es');
    body(130,98,'direkt im nächsten Feld weiter.');
  } else body(130,55,'Je Feld eine Taste.');
  body(15,110,hint || 'Ein Feld entspricht einer Schreibposition. Alle Zeichen im selben Feld liegen im fertigen Bild übereinander.');
  rule(115);
  label(15,123,'TIPPPLAN');
  body(52,123,`${strikes} Zeichen   /   ${spaces} Leerzeichen   /   ${backs} Rückschritte`);
  const x0 = 24, y0 = 134, w = 170/width, h = 10.1;
  const centre = {font:'F3',size:10,align:'centre',colour:pine};
  for(let j=0;j<width;j++) p.text(x0+w*(j+.5),131,j+1,centre);
  rows.forEach((row,i)=>{
    const y = y0+i*h;
    p.text(18,y+6.3,i+1,centre);
    for(let j=0;j<width;j++){
      const marks = row[j]?.marks;
      const x = x0+j*w;
      if (!marks) {
        p.rect(x,y,w,h,{grey:0.94});
        p.line(x,y+h,x+w,y,{grey:0.78});
      } else {
        if(marks.length>1) p.rect(x,y,w,h,{colour:blush});
        if(marks===' ') p.rect(x+w/2-1.1,y+h/2-1.1,2.2,2.2,{fill:false,grey:0.45});
        else p.text(x+w/2,y+6.6,marks,{...centre,size:14,colour:marks.length>1 ? berry : pine});
      }
    }
    p.line(x0,y,194,y,{grey:0.55});
  });
  const end = y0+h*rows.length;
  p.line(x0,end,194,end,{grey:0.55});
  for(let j=0;j<=width;j++) p.line(x0+j*w,y0,x0+j*w,end,{grey:0.68});
  p.rect(15,240,180,31,{colour:mist});
  label(19,247,'01'); body(28,247,'Einfacher Zeilenabstand. Jede Zeile links an derselben Stelle beginnen. Eine Farbe genügt.');
  label(19,253,'02'); body(28,253,'Quadrat = Leertaste. Graue Felder auslassen. Dann zur nächsten Zeile wechseln.');
  label(19,259,'03'); body(28,259,'Mehrere Zeichen im Feld von links nach rechts tippen. Zwischen zwei Zeichen einmal zurück.');
  label(19,265,'04'); body(28,265,'Die Ziffern am Rand nur mitzählen. Erst auf Restpapier üben, bei dichtem Überdruck sanft anschlagen.');
  body(15,279,'I = großes i, O = großes o. Der Plan zeigt die Tastenfolge, die Vorschau das ungefähre Druckbild.');
  body(15,285,'Auf A4 mit 100 % drucken. Kontrolllinie rechts = 20 mm.');
  p.line(174,284,194,284,{colour:pine,width:1.2});
  return p;
}

function practice(machine, colour) {
  const p = new Page(210,297);
  const title = (y,s) => p.text(16,y,s,{font:'F3',size:15,colour:pine});
  const body = (y,s) => p.text(16,y,s,{font:'F1',size:11});
  p.text(16,16,'ÜBERDRUCK    /    DRUCKWERKSTATT',{font:'F3',size:11,colour:berry});
  p.text(16,33,'Schicht für Schicht',{font:'F3',size:27,colour:pine});
  body(43,`${machine.name}    /    ${machine.cpi} Zeichen pro Zoll    /    ${machine.lpi} Zeilen pro Zoll`);
  p.line(16,50,194,50,{colour:pine});
  title(62,'01   Den Wagen einrichten');
  body(71,'Spanne zuerst ein Stück Restpapier ein. Wähle einfachen Zeilenabstand und beginne mit Schwarz.');
  body(78,'Setze den linken Randsteller auf den Anfang des Motivs. Halte rechts eine zusätzliche Spalte frei.');
  body(85,'Für den linken Rand kannst du das Papier seitlich versetzen, bis der Randsteller den Startpunkt erreicht.');
  title(101,'02   Ein Stern in vier Anschlägen');
  body(110,'Tippe ein großes O. Die Taste bewegt den Wagen ein Feld weiter. Mit der Rücktaste kommst du');
  body(117,'genau zum O zurück. Tippe ein großes X darüber. Wiederhole das mit Plus und Bindestrich.');
  for(let i=0;i<4;i++) {
    const x = 16+i*45;
    p.rect(x,124,43,32,{colour:mist});
    for(const key of 'OX+-'.slice(0,i+1))
      p.text(x+21.5,141,key,{font:'F2',size:36,align:'centre'});
    p.text(x+21.5,151,['O','zurück, X','zurück, +','zurück, -'][i],
      {font:'F3',size:11,align:'centre',colour:pine});
  }
  body(165,'Die Bilder zeigen dasselbe Feld nach jedem Anschlag. Nach dem Bindestrich steht der Wagen');
  body(172,'schon im nächsten Feld. Kein zusätzlicher Leerschritt! Im Plan steht OX+- in einem Feld.');
  title(188,'03   Die erste Probezeile');
  const example = planOverstrikes('A [O+] [OX+-] A',machine);
  impression(p,example,50,206,3);
  p.text(94,203,'A   Leer   O R +   Leer   O R X R + R -   Leer   A',
    {font:'F3',size:9,colour:berry});
  p.text(94,212,'R steht hier für die Rücktaste. Tippe kein R.',{font:'F1',size:10});
  body(224,'Zähle sieben Felder. Beide A liegen sechs Schritte auseinander. Wenn das zweite A zu weit rechts');
  body(231,'steht, prüfe die Rückschritte. Sind die Zeichen zu dunkel, schlage die oberen Schichten leichter an.');
  title(248,'04   Vom Plan aufs Papier');
  body(257,'Lies jede Zeile von links nach rechts. Arbeite alle Zeichen eines Feldes sofort übereinander.');
  body(264,'Kleine Quadrate sind Leerzeichen. Gleiche Zeilennummer heißt weiter. Mit dem Wagenrücklauf');
  body(271,colour ? 'beginnst du die nächste Zeile. Die unterstrichenen Felder gehören zum zweiten Durchgang in Rot.' :
    'beginnst du die nächste Zeile. Die Farben im Plan helfen beim Lesen. Ein schwarzes Band genügt.');
  body(284,'Drucke die Anleitung auf A4 mit 100 %. Das Schriftbild deiner Maschine kann leicht abweichen.');
  return p;
}

// Wrap the instructions only. A continued strip must never advance the platen.
// Keep a physical line on one page whenever it fits there.
export function typingPages(plan) {
  const capacity = 28;
  const pages = [];
  let page = [];
  const flush = () => { if (page.length) pages.push(page); page = []; };
  plan.rows.forEach((row, r) => {
    const count = Math.max(1, Math.ceil(row.length / 24));
    if (page.length + count > capacity) flush();
    for (let i=0; i<count; i++) {
      if (page.length === capacity) flush();
      const start = i*24;
      page.push({ r, start, cells:row.slice(start,start+24), last:i===count-1 });
    }
  });
  flush();
  return pages;
}

function plate({title = 'Überdruck',hint}, plan, number, gallery) {
  const p = new Page(210,297);
  const { rows, width, dx, dy, strikes, spaces, backs } = plan;
  const w = width*dx, h = rows.length*dy;
  if (gallery) {
    // The gallery is for framing. Keep every registration mark off the print.
    impression(p,plan,105,143,Math.min(166/w,211/h));
    p.line(22,263,188,263,{colour:pine});
    p.text(22,272,title,{font:'F3',size:12,colour:pine});
    p.text(161,272,String(number).padStart(2,'0')+'   /   '+width+' x '+rows.length,
      {font:'F2',size:9,colour:pine});
    return p;
  }
  const scale = Math.min(1, 176/w, 165/h);
  const label = (x,y,s) => p.text(x,y,s,{font:'F3',size:10,colour:pine});
  label(16,16,'ÜBERDRUCK    /    BLATT ' + String(number).padStart(2,'0'));
  label(138,16,plan.machine.name.slice(0,25));
  p.line(16,22,194,22,{colour:pine});
  p.text(16,37,title,{font:'F3',size:24,colour:pine});
  label(16,46,`${width} Spalten  x  ${rows.length} Zeilen     /     ${w.toFixed(1)} x ${h.toFixed(1)} mm`.replaceAll('.',','));
  impression(p,plan,105,137,scale);
  if (hint) p.text(16,231,hint,{font:'F1',size:10});
  p.line(16,238,194,238,{colour:pine});
  label(16,247,`${strikes} Zeichen     ${spaces} Leerzeichen     ${backs} Rückschritte`);
  p.text(16,256, scale === 1 ? 'Vorschau in Originalgröße bei A4-Druck mit 100 %.' :
    'Verkleinerte Vorschau. Die Maße oben gelten für die Schreibmaschine.',{font:'F1',size:10});
  if (plan.redCount) {
    label(16,265,`ZWEI DURCHGÄNGE    /    ${plan.redCount} rote Felder`);
    p.text(16,272,'Schwarz zuerst. Für jedes unterstrichene Feld einmal die Leertaste drücken. Papier eingespannt lassen.',{font:'F1',size:10});
    p.text(16,278,`Zur ersten Zeile zurück (${rows.length-1} Zeilen ab der letzten). Auf Rot stellen. Nur die unterstrichenen Felder tippen.`,{font:'F1',size:10});
    p.text(16,284,'Alle anderen Felder mit der Leertaste übergehen. Einfarbig einfach alle Zeichen in einem Durchgang tippen.',{font:'F1',size:10});
    return p;
  }
  const stacks = [...new Set(rows.flat().map(c=>c.marks).filter(s=>s.length>1))];
  if (stacks.length) {
    p.text(16,268,'Im selben Feld     /     R = Rücktaste',{font:'F3',size:10,colour:berry});
    stacks.sort((a,b)=>b.length-a.length).slice(0,3).forEach((s,i)=>{
      label(16+i*60,278,s+'  =  '+actions(s,'R'));
    });
  }
  return p;
}

function instructions(strips, title, index, total, colour) {
  const p = new Page(210,297);
  const label = (x,y,s) => p.text(x,y,s,{font:'F3',size:10,colour:pine});
  label(15,15,title);
  label(144,15,`TIPPPLAN   ${index+1} / ${total}`);
  const body = (y,s) => p.text(15,y,s,{font:'F1',size:10});
  body(23,'Von links nach rechts lesen. Bei gleicher Zeilennummer direkt weitertippen. Erst bei neuer Nummer');
  body(29,'den Wagen zurückführen und eine Zeile weiterschalten. Ein kleines Quadrat steht für ein Leerzeichen.');
  label(13,40,'Zeile');
  label(29,40,'Spalte');
  const x = 46, w = 6.25, h = 7.7;
  for (let j=0;j<24;j++) p.text(x+(j+.5)*w,40,j+1,{align:'centre',size:8,colour:pine});
  strips.forEach(({r,start,cells,last},i)=>{
    const y = 43+i*h;
    if (r%2===0) p.rect(13,y,183,h,{colour:mist});
    p.text(15,y+5,r+1,{font:'F3',size:10,colour:pine});
    p.text(29,y+5,start+1,{size:10,colour:pine});
    if (!cells.length) p.text(x+1,y+5,'Leerzeile',{size:9});
    cells.forEach(({marks,red},j)=>{
      const left = x+j*w;
      if (marks.length>1) p.rect(left,y,w,h,{colour:blush});
      if (red) p.line(left+.55,y+h-1,left+w-.55,y+h-1,{colour:berry,width:1.2});
      if (marks===' ') p.rect(left+w/2-.8,y+h/2-.8,1.6,1.6,{fill:false,grey:.47});
      else p.text(left+w/2,y+5,marks,{font:'F3',size:[0,12,11,9,7][marks.length],
        align:'centre',colour:(colour ? red : marks.length>1) ? berry : pine});
      p.line(left,y,left,y+h,{grey: j%5 ? .81 : .51});
    });
    if (!last) p.text(197,y+5,'+',{size:10,colour:berry});
    p.line(13,y+h,196,y+h,{grey: last ? .52 : .82});
  });
  body(267,'Spalte nennt die Startposition. Die Zahlen oben zählen die Felder im Streifen. Das + rechts heißt weiter.');
  body(273,'Bei mehreren Zeichen pro Feld zwischen je zwei Anschlägen einmal zurück. Nach dem letzten direkt weiter.');
  body(279,colour ? 'Unterstrichen = Rot. Beim ersten Durchgang dort je ein Leerzeichen tippen. Beim zweiten nur Rot tippen.' :
    'Einfacher Zeilenabstand. I = großes i, O = großes o. Mit einer Farbe tippen. Die Randzahlen weglassen.');
  return p;
}

// An illustrated index lets the reader print one complete pattern. Use page
// numbers from the assembled workbook so changes in wrapping cannot skew them.
function contents(entries) {
  const p = new Page(210,297);
  p.text(16,18,'Motivübersicht',{font:'F3',size:24,colour:pine});
  p.text(136,17,'SCHREIBMASCHINENKUNST',{font:'F3',size:10,colour:berry});
  p.line(16,24,194,24,{colour:pine});
  p.text(16,32,'Drucke Seite 2 zum Üben und den Seitenbereich deines Motivs. Wähle A4 und 100 % Druckgröße.',
    {font:'F1',size:10});
  entries.forEach(({title,plan,first,last},i)=>{
    const x = 16+(i%2)*94, y = 40+Math.floor(i/2)*83;
    const scale = Math.min(78/(plan.width*plan.dx),58/(plan.rows.length*plan.dy));
    impression(p,plan,x+42,y+30,scale);
    p.line(x,y+64,x+84,y+64,{colour:pine});
    p.text(x,y+70,title,{font:'F3',size:12,colour:pine});
    p.text(x+57,y+70,`S. ${first} - ${last}`,{font:'F3',size:10,colour:berry});
    p.text(x,y+76,`${plan.width} x ${plan.rows.length}   /   ${plan.backs} Rückschritte`,{size:9});
  });
  return p;
}

export function overstrikePdf(patterns, machine, chosen, { gallery = false } = {}) {
  if (!patterns.length) throw Error('Choose a motif.');
  const pages = [];
  const entries = [];
  const colour = machine.twoColour && patterns.some(m=>m.redKeys);
  if (!gallery && patterns.length > 1 && machine.backspace) pages.push(practice(machine, colour));
  patterns.forEach((pattern,i) => {
    const first = pages.length + 2;
    const plan = ribbonPlan(pattern.source, machine, chosen, pattern.redKeys);
    if (!gallery && !plan.redCount && plan.width<=10 && plan.rows.length<=10) {
      pages.push(guide(pattern,plan,i+1));
      return;
    }
    pages.push(plate(pattern,plan,i+1,gallery));
    if (gallery) return;
    const sheets = typingPages(plan);
    sheets.forEach((strips,j)=>pages.push(instructions(strips,pattern.title ?? 'Überdruck',j,sheets.length,plan.redCount)));
    entries.push({title: pattern.title ?? 'Überdruck',plan,first,last:pages.length+1});
  });
  if (colour && entries.length>1 && entries.length<=6 && entries.length===patterns.length) {
    pages.unshift(contents(entries));
  }
  return buildPdf(pages,'Überdruck - Schreibmaschinenkunst');
}
