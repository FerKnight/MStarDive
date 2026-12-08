// Ficha de un personaje: cabecera, artefactos, equipamientos, monsterlings y rasgos.
import { $, el, by, rows, tags, sec, claseGrado } from './utils.js';
import { retrato, imagen, RUTAS } from './imagen.js';

const PIEZAS = ['c', 'p', 'g', 'b'];
const SLOTS_MONSTER = [['link', 'Link'], ['e2', 'E2'], ['e3', 'E3'], ['legendario', 'Legendario']];

// Miniatura con la imagen del elemento de la hoja, o la inicial si falta.
const miniatura = (ruta, nombre, clase) => imagen(ruta, nombre, clase);

// Imagen a la izquierda (borde del color del grado, elemento abajo a la derecha);
// a la derecha: nombre, tipo y rango, uno debajo de otro. El grado no se muestra.
function cabecera(b, p) {
  const c = el('div', 'cab-ficha'), t = el('div');
  t.append(el('h2', 0, p.nombre), el('div', 'dato', p.tipo), el('div', 'dato mut', p.rango));
  c.append(retrato(p, 'ficha ' + claseGrado(p.grado)), t);
  b.append(c);
}

// Imagen y nombre a la izquierda, subestadística debajo del nombre; la habilidad está oculta y se expande.
function artefactos(b, p, db) {
  const pa = by(db['P+A'], 'nombre', p.nombre);
  if (!pa) return;
  sec(b, 'Artefactos');
  [['Principal', pa['artefacto principal']], ['Alternativa', pa.alternativa]].forEach(([etiqueta, n]) => {
    if (!n) return;
    const a = by(db.Artefactos, 'nombre', n), c = el('div', 'card');
    const fila = el('div', 'fila'), info = el('div');
    info.append(el('div', 'mut', etiqueta), el('b', 0, n));
    if (a && a.subestadistica) info.append(el('div', 'mut', a.subestadistica));
    fila.append(a ? miniatura(RUTAS.artefactos + a.id + '.png', n, 'mini') : el('span', 'sin-img mini', n.charAt(0).toUpperCase()), info);
    c.append(fila);
    if (a && a.habilidad) {
      const d = el('details');
      d.append(el('summary', 0, 'Habilidad'), el('div', 0, a.habilidad));
      c.append(d);
    }
    b.append(c);
  });
}

// Letras de las piezas a mostrar: las que indica la hoja ("C-P-G-B") o, si no, las del set.
function letras(texto, set) {
  const t = String(texto || '');
  if (t && /^[cpgb\s,\-\/+·]+$/i.test(t)) return [...new Set(t.toLowerCase().match(/[cpgb]/g))];
  return set ? PIEZAS.filter(k => set[k]) : [];
}

// Cada set con sus piezas (imágenes) y sus efectos de 2P y 4P.
function equipamientos(b, p, db) {
  const pe = rows(db['P+E'], 'nombre', p.nombre);
  if (!pe.length) return;
  sec(b, 'Equipamientos');
  pe.forEach(r => {
    const c = el('div', 'card');
    c.append(el('b', 0, r.rol));
    [[r.equipo1, r.piezas1], [r.equipo2, r.piezas2]].forEach(([id, pz]) => {
      if (!id) return;
      const q = by(db.Equipamientos, 'id', id), bloque = el('div', 'conj');
      bloque.append(el('b', 0, q ? q.nombre : id));
      if (q) {
        const img = el('div', 'piezas');
        letras(pz, q).forEach(k => img.append(imagen(RUTAS.equipamientos + q.id + '_' + k + '.png', k.toUpperCase(), 'pieza')));
        bloque.append(img);
        if (q['efecto 2p']) bloque.append(el('div', 'mut', '2P: ' + q['efecto 2p']));
        if (q['efecto 4p']) bloque.append(el('div', 'mut', '4P: ' + q['efecto 4p']));
      }
      c.append(bloque);
    });
    b.append(c);
  });
}

// Cada monsterling con su imagen; sus efectos están ocultos y se expanden.
function monsterlings(b, p, db) {
  const pm = rows(db['P+M'], 'nombre', p.nombre);
  if (!pm.length) return;
  sec(b, 'Monsterlings');
  pm.forEach(r => {
    const c = el('div', 'card');
    c.append(el('b', 0, r.rol));
    SLOTS_MONSTER.forEach(([k, etiqueta]) => {
      const n = r[k];
      if (!n) return;
      const m = by(db.Monsterlings, 'nombre', n);
      const info = el('div');
      info.append(el('b', 0, n), el('div', 'mut', etiqueta));
      const img = m ? miniatura(RUTAS.monsterlings + m.id + '.png', n, 'chico') : el('span', 'sin-img chico', n.charAt(0).toUpperCase());
      if (m && (m['efecto de rango'] || m.link)) {
        const d = el('details', 'det-fila'), s = el('summary');
        s.append(img, info);
        d.append(s, el('div', 0, m['efecto de rango']), el('div', 'mut', m.link));
        c.append(d);
      } else {
        const fila = el('div', 'fila');
        fila.append(img, info);
        c.append(fila);
      }
    });
    b.append(c);
  });
}

function rasgos(b, p, db) {
  const pr = by(db['P+R'], 'nombre', p.nombre);
  if (!pr) return;
  sec(b, 'Rasgos');
  b.append(tags([1, 2, 3, 4].map(i => pr['rasgo ' + i])));
}

export function abrirDetalle(p, db) {
  const b = $('#dlgb');
  b.replaceChildren();
  [cabecera, artefactos, equipamientos, monsterlings, rasgos].forEach(s => s(b, p, db));
  $('#dlg').showModal();
  $('#dlg').scrollTop = 0;
}
