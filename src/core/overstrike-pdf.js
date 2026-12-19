import { Page, buildPdf } from './pdf.js';
import { planOverstrikes, actions } from './overstrike.js';

const pine = [0.07, 0.26, 0.23], berry = [0.63, 0.15, 0.12];
const mist = [0.93, 0.96, 0.95], blush = [0.99, 0.93, 0.89];

// Courier advances 0.6 em. Draw every strike at exactly the same origin.
function impression(page, plan, cx, cy, scale) {
  const { rows, width, dx, dy } = plan;
  const size = dx * scale * 72 / 25.4 / 0.6;
  rows.forEach((row, y) => row.forEach(({ marks }, x) => {
    const left = cx + (x - width / 2) * dx * scale;
    const base = cy + (y + 0.5 - rows.length / 2) * dy * scale + dx * scale / 2;
    for (const key of marks) page.text(left, base, key, { size });
  }));
}

function guide({ source, title = 'Überdruck', hint }, machine, chosen, number) {
  const plan = planOverstrikes(source, machine, chosen);
  const { width, rows, dx, dy, strikes, spaces, backs } = plan;
  const p = new Page(210, 297);
  const label = (x,y,s,colour = pine) => p.text(x,y,s,{font:'F3',size:10,colour});
  const body = (x,y,s) => p.text(x,y,s,{font:'F1',size:10.5});
  const rule = y => p.line(15,y,195,y,{colour:pine,width:0.8});
  label(15,15,'WEIHNACHTSPOST   /   ÜBERDRUCK     ' + String(number).padStart(2,'0'),berry);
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
        else p.text(x+w/2,y+6.6,marks,{...centre,size:14,colour:marks.length>1?berry:pine});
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

function practice(machine) {
  const p = new Page(210,297);
  const title = (y,s) => p.text(16,y,s,{font:'F3',size:15,colour:pine});
  const body = (y,s) => p.text(16,y,s,{font:'F1',size:11});
  p.text(16,16,'WEIHNACHTSPOST    /    DRUCKWERKSTATT',{font:'F3',size:11,colour:berry});
  p.text(16,33,'Schicht für Schicht',{font:'F3',size:27,colour:pine});
  body(43,`${machine.name}    /    ${machine.cpi} Zeichen pro Zoll    /    ${machine.lpi} Zeilen pro Zoll`);
  p.line(16,50,194,50,{colour:pine});
  title(62,'01   Den Wagen einrichten');
  body(71,'Spanne zuerst ein Stück Restpapier ein. Wähle einfachen Zeilenabstand und eine Farbbandhälfte.');
  body(78,'Setze den linken Randsteller auf den Anfang des Motivs. Halte rechts eine zusätzliche Spalte frei.');
  body(85,'Für die Postkarte kannst du die Karte seitlich versetzen, bis der Randsteller den Startpunkt erreicht.');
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
  body(172,'schon im nächsten Feld. Kein zusätzlicher Leerschritt! Im Plan steht dafür die Gruppe OX+-');
  title(188,'03   Die erste Probezeile');
  const example = planOverstrikes('A [O+] [OX+-] A',machine);
  impression(p,example,50,206,3);
  p.text(94,203,'A   Leer   O R +   Leer   O R X R + R -   Leer   A',
    {font:'F3',size:9,colour:berry});
  p.text(94,212,'R steht hier für die Rücktaste. Tippe kein R.',{font:'F1',size:10});
  body(224,'Zähle sieben Felder. Beide A liegen sechs Schritte auseinander. Wenn das zweite A zu weit rechts');
  body(231,'steht, prüfe die Rückschritte. Sind die Zeichen zu dunkel, schlage die oberen Schichten leichter an.');
  title(248,'04   Vom Plan auf die Karte');
  body(257,'Lies jede Zeile von links nach rechts. Arbeite alle Zeichen eines Feldes sofort übereinander.');
  body(264,'Kleine Quadrate sind Leerzeichen. Graue Felder mit Diagonale auslassen. Mit dem Wagenrücklauf');
  body(271,'beginnst du die nächste Zeile. Die Farben im Plan helfen beim Lesen. Ein schwarzes Band genügt.');
  body(284,'Drucke die Anleitung auf A4 mit 100 %. Das Schriftbild deiner Maschine kann leicht abweichen.');
  return p;
}

export function overstrikePdf(patterns, machine, chosen) {
  if (!patterns.length) throw Error('Choose a motif.');
  const pages = patterns.map((m,i) => guide(m,machine,chosen,i+1));
  if (patterns.length > 1 && machine.backspace) pages.unshift(practice(machine));
  return buildPdf(pages, 'Weihnachtspost - Überdruck');
}
