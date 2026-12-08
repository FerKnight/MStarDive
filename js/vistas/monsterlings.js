import { el, tags, norm } from '../utils.js';
import { imagen, RUTAS } from '../imagen.js';
import { filtroElementoEn } from '../filtros.js';

// Palabras que se buscan en el efecto de rango y en el link para cada opción del filtro "Efecto".
const EFECTOS = {
  'ATQ': /\b(atq|ataque)\b/,
  'DEF': /\b(def|defensa)\b/,
  'RES': /\b(res|resistencia)\b/,
  'Crítico': /critic/,
  'Debilidad': /debilidad/
};
// Un monsterling tiene link si la columna link trae texto (se ignoran celdas vacías o con "-").
const tieneLink = x => !!x.link && !['', '-'].includes(String(x.link).trim());
const textoEfecto = x => norm((x['efecto de rango'] || '') + ' ' + (x.link || ''));

export default {
  nombre: 'Monsterlings',
  filtros: [
    { k: 'region', label: 'Región', soloNombrados: true },
    filtroElementoEn('efecto de rango', 'link'),
    { k: 'efecto', label: 'Efecto', opciones: Object.keys(EFECTOS), coincide: (x, v) => EFECTOS[v].test(textoEfecto(x)) },
    { k: 'conlink', label: 'Link', opciones: ['Con Link', 'Sin Link'], coincide: (x, v) => (v === 'Con Link') === tieneLink(x) }
  ],
  // Siempre ordenados por número (nro), de menor a mayor.
  datos: db => [...(db.Monsterlings || [])].sort((a, b) => (Number(a.nro) || 0) - (Number(b.nro) || 0)),
  tarjeta(x) {
    // Legendarios con borde dorado; el resto sin borde.
    const c = el('div', 'card ' + (norm(x.tipo) === 'legendario' ? 'leg' : 'sin-borde'));
    const cab = el('div', 'fila'), info = el('div');
    info.append(el('h3', 0, x.nombre), tags(['#' + x.nro, x.region, x.tipo]));
    cab.append(imagen(RUTAS.monsterlings + x.id + '.png', x.nombre, 'mini'), info);
    c.append(cab, el('div', 0, x['efecto de rango']));
    // Si el monsterling tiene efecto de link, se muestra en un bloque expandible.
    if (tieneLink(x)) {
      const d = el('details');
      d.append(el('summary', 0, 'Efecto de link'), el('div', 0, x.link));
      c.append(d);
    }
    return c;
  }
};
