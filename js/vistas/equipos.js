import { el, has, by, norm, claseElem, coincide } from '../utils.js';
import { imagen, RUTAS } from '../imagen.js';
import { filtroElementoIconos } from '../filtros.js';

// Texto buscable de un equipo: elemento, personajes y monsterlings.
const texto = t => [t.elemento, ...t.equipo.flatMap(m => [m.personaje, ...m.monsterlings])].join(' ');
const FILTROS = [filtroElementoIconos];   // un solo elemento a la vez
const filtrar = (db, f) => (db.Equipos || []).filter(t =>
  (!f.q || has({ a: texto(t) }, f.q)) && coincide(t, { ...f, q: '' }, FILTROS));

// Nombres abreviados que se usan en la pestaña Equipos de la hoja -> id real (nombre del archivo de imagen).
// Para agregar otro, añade una línea con el nombre en minúsculas.
const ALIAS = {
  Personajes: {
    'verna v.': 'verna_verano',
    'francis v.': 'francis_verano'
  },
  Monsterlings: {}
};

// Icono con el nombre debajo. Usa la imagen si el nombre (o su alias) existe en la hoja; si no, la inicial.
function item(db, hoja, ruta, nombre, extra) {
  const id = ALIAS[hoja][norm(nombre)] || (by(db[hoja], 'nombre', nombre) || {}).id;
  const it = el('div', 'mon ' + extra);
  it.title = nombre;
  it.append(
    id ? imagen(ruta + id + '.png', nombre, 'chico') : el('span', 'sin-img chico', nombre.charAt(0).toUpperCase()),
    el('span', 0, nombre)
  );
  return it;
}

// Un integrante: el personaje y sus monsterlings en una misma línea.
function integrante(db, m) {
  const fila = el('div', 'mons');
  fila.append(item(db, 'Personajes', RUTAS.personajes, m.personaje, 'pj'));
  m.monsterlings.forEach(n => fila.append(item(db, 'Monsterlings', RUTAS.monsterlings, n, '')));
  const c = el('div', 'miembro');
  c.append(fila);
  return c;
}

export default {
  nombre: 'Equipos',
  filtros: FILTROS,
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
