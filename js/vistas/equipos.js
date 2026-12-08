import { el, has, by, claseElem, coincide } from '../utils.js';
import { imagen, RUTAS } from '../imagen.js';
import { filtroElementoIconos } from '../filtros.js';

// Texto buscable de un equipo: elemento, personajes y monsterlings.
const texto = t => [t.elemento, ...t.equipo.flatMap(m => [m.personaje, ...m.monsterlings])].join(' ');
const FILTROS = [filtroElementoIconos];
const filtrar = (db, f) => (db.Equipos || []).filter(t =>
  (!f.q || has({ a: texto(t) }, f.q)) && coincide(t, { ...f, q: '' }, FILTROS));

// Miniatura: usa la imagen si el nombre existe en la hoja correspondiente; si no, la inicial.
function miniatura(db, hoja, ruta, nombre, clase) {
  const fila = by(db[hoja], 'nombre', nombre);
  return fila ? imagen(ruta + fila.id + '.png', nombre, clase) : el('span', 'sin-img ' + clase, nombre.charAt(0).toUpperCase());
}

// Un integrante del equipo: personaje con sus monsterlings.
function integrante(db, m) {
  const c = el('div', 'miembro'), cab = el('div', 'fila'), mons = el('div', 'mons');
  cab.append(miniatura(db, 'Personajes', RUTAS.personajes, m.personaje, 'chico'), el('b', 0, m.personaje));
  m.monsterlings.forEach(n => {
    const mo = el('div', 'mon');
    mo.title = n;
    mo.append(miniatura(db, 'Monsterlings', RUTAS.monsterlings, n, 'chico'), el('span', 0, n));
    mons.append(mo);
  });
  c.append(cab, mons);
  return c;
}

export default {
  nombre: 'Equipos',
  filtros: FILTROS,   // barra de iconos de elementos
  datos: db => db.Equipos,
  coincidencias: (db, f) => filtrar(db, f).length,
  render(db, f) {
    const cont = el('div');
    const T = filtrar(db, f);
    [...new Set(T.map(t => t.elemento))].forEach(e => {
      cont.append(el('h4', claseElem(e), e));
      const g = el('div', 'cols ancho');
      T.filter(t => t.elemento === e).forEach(t => {
        const c = el('div', 'card');
        t.equipo.forEach(m => c.append(integrante(db, m)));
        g.append(c);
      });
      cont.append(g);
    });
    if (!T.length) cont.append(el('p', 'mut', 'Sin resultados.'));
    return cont;
  }
};
