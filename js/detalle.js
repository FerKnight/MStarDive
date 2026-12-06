// Ventana de detalle de un personaje: artefactos, equipamientos, monsterlings y rasgos.
import { $, el, by, rows, tags, sec } from './utils.js';
import { retrato } from './imagen.js';

function artefactos(b, p, db) {
  const pa = by(db['P+A'], 'nombre', p.nombre);
  if (!pa) return;
  sec(b, 'Artefactos');
  [['Principal', pa['artefacto principal']], ['Alternativa', pa.alternativa]].forEach(([l, n]) => {
    if (!n) return;
    const a = by(db.Artefactos, 'nombre', n), c = el('div', 'card');
    c.append(el('b', 0, l + ': ' + n));
    if (a) c.append(el('div', 'mut', a.subestadistica), el('div', 0, a.habilidad));
    b.append(c);
  });
}

function equipamientos(b, p, db) {
  const pe = rows(db['P+E'], 'nombre', p.nombre);
  if (!pe.length) return;
  sec(b, 'Equipamientos');
  pe.forEach(r => {
    const c = el('div', 'card');
    c.append(el('b', 0, r.rol));
    [[r.equipo1, r.piezas1], [r.equipo2, r.piezas2]].forEach(([id, pz]) => {
      if (!id) return;
      const q = by(db.Equipamientos, 'id', id);
      c.append(el('div', 0, (q ? q.nombre : id) + (pz ? ' (' + pz + ')' : '')));
      if (q && q['efecto 2p']) c.append(el('div', 'mut', '2P: ' + q['efecto 2p']));
      if (q && q['efecto 4p']) c.append(el('div', 'mut', '4P: ' + q['efecto 4p']));
    });
    b.append(c);
  });
}

function monsterlings(b, p, db) {
  const pm = rows(db['P+M'], 'nombre', p.nombre);
  if (!pm.length) return;
  sec(b, 'Monsterlings');
  pm.forEach(r => b.append(el('div', 'card',
    r.rol + ': ' + [r.link, r.e2, r.e3].filter(Boolean).join(' · ') + (r.legendario ? ' · ★ ' + r.legendario : ''))));
}

function rasgos(b, p, db) {
  const pr = by(db['P+R'], 'nombre', p.nombre);
  if (!pr) return;
  sec(b, 'Rasgos');
  b.append(tags([1, 2, 3, 4].map(i => pr['rasgo ' + i])));
}

export function abrirDetalle(p, db) {
  const b = $('#dlgb');
  b.replaceChildren(retrato(p, 'grande'), el('h2', 0, p.nombre), tags([p.tipo, p.rango, '★' + p.grado]));
  [artefactos, equipamientos, monsterlings, rasgos].forEach(s => s(b, p, db));
  $('#dlg').showModal();
}
