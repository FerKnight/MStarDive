// Ficha de un personaje: cabecera, artefactos, equipamientos, monsterlings y rasgos.
import { $, el, by, rows, tags, sec, claseGrado } from './utils.js';
import { retrato, imagen, RUTAS } from './imagen.js';
import { ampliar } from './lightbox.js';

const PIEZAS = ['c', 'p', 'g', 'b'];
const SLOTS_MONSTER = ['link', 'e2', 'e3', 'legendario'];   // columnas de P+M, en orden; la primera es el Link

// Miniatura con la imagen del elemento de la hoja, o la inicial si falta.
const miniatura = (ruta, nombre, clase) => imagen(ruta, nombre, clase);

// Imagen a la izquierda (borde del color del grado, elemento abajo a la derecha);
// a la derecha: nombre, tipo y rango, uno debajo de otro. El grado no se muestra.
function cabecera(b, p) {
  const c = el('div', 'cab-ficha'), t = el('div');
  t.append(el('h2', 0, p.nombre), el('div', 'dato', p.tipo), el('div', 'dato mut', p.rango));
  const r = retrato(p, 'ficha zoom ' + claseGrado(p.grado), true);   // imagen de perfil (no el icono de la lista)
  r.onclick = () => {   // al pulsarla se amplía
    const img = r.querySelector('img.foto');
    if (img) ampliar(img.currentSrc || img.src, p.nombre, claseGrado(p.grado));
  };
  c.append(r, t);
  b.append(c);
}

// Imagen y nombre a la izquierda, subestadística debajo del nombre; la habilidad está oculta y se expande.
function artefactos(b, p, db) {
  const pa = by(db['P+A'], 'nombre', p.nombre);
  if (!pa) return;
  sec(b, 'Artefactos');
  [['Principal', pa['artefacto principal']], ['Alternativa', pa.alternativa]].forEach(([etiqueta, n]) => {
    if (!n) return;
    const a = by(db.Artefactos, 'nombre', n), c = el('div', 'card ' + (a ? claseGrado(a.grado) : ''));   // borde según el grado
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

// Todas las piezas en una misma línea horizontal y debajo los efectos.
// Un solo set: sus 4 piezas con los efectos de 2 y 4 piezas.
// Dos sets distintos: 2 piezas de cada uno (4 en total) y solo el efecto de 2 piezas de cada set.
function equipamientos(b, p, db) {
  const pe = rows(db['P+E'], 'nombre', p.nombre);
  if (!pe.length) return;
  sec(b, 'Equipamientos');
  pe.forEach(r => {
    const c = el('div', 'card');
    c.append(el('b', 0, r.rol));
    const sets = [[r.equipo1, r.piezas1], [r.equipo2, r.piezas2]].filter(([id]) => id)
      .map(([id, pz]) => ({ id, pz, q: by(db.Equipamientos, 'id', id) }));
    const doble = sets.length === 2;

    const fila = el('div', 'piezas');
    sets.forEach(s => {
      if (!s.q) return;
      let ls = letras(s.pz, s.q);
      if (doble) ls = ls.slice(0, 2);
      ls.forEach(k => fila.append(imagen(RUTAS.equipamientos + s.q.id + '_' + k + '.png', k.toUpperCase(), 'pieza')));
    });
    c.append(fila);

    sets.forEach(s => {
      const bloque = el('div', 'conj');
      bloque.append(el('b', 0, s.q ? s.q.nombre : s.id));
      if (s.q && s.q['efecto 2p']) bloque.append(el('div', 'mut', '2 piezas: ' + s.q['efecto 2p']));
      if (s.q && !doble && s.q['efecto 4p']) bloque.append(el('div', 'mut', '4 piezas: ' + s.q['efecto 4p']));
      c.append(bloque);
    });
    b.append(c);
  });
}

// Monsterlings en una línea horizontal (el primero es el Link, con borde rojo), el efecto de rango de
// cada uno equipado y, solo para el Link, su efecto de link en un bloque expandible.
function monsterlings(b, p, db) {
  const pm = rows(db['P+M'], 'nombre', p.nombre);
  if (!pm.length) return;
  sec(b, 'Monsterlings');
  pm.forEach(r => {
    const c = el('div', 'card');
    c.append(el('b', 0, r.rol));
    const equipados = SLOTS_MONSTER.filter(k => r[k]).map(k => ({ k, n: r[k], m: by(db.Monsterlings, 'nombre', r[k]) }));

    const fila = el('div', 'fila-mons');
    equipados.forEach(({ k, n, m }) => {
      const it = el('div', 'mon-it' + (k === 'link' ? ' es-link' : ''));
      it.title = n;
      it.append(m ? imagen(RUTAS.monsterlings + m.id + '.png', n, 'chico') : el('span', 'sin-img chico', n.charAt(0).toUpperCase()), el('span', 0, n));
      fila.append(it);
    });
    c.append(fila);

    equipados.forEach(({ n, m }) => {
      if (!m || !m['efecto de rango']) return;
      const d = el('div', 'efecto');
      d.append(el('b', 0, n + ': '), m['efecto de rango']);
      c.append(d);
    });

    const enlace = equipados.find(e => e.k === 'link');
    if (enlace && enlace.m && enlace.m.link) {
      const d = el('details');
      d.append(el('summary', 0, 'Efecto de link'), el('div', 0, enlace.m.link));
      c.append(d);
    }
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
