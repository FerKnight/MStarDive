import { el, tags, norm } from '../utils.js';

export default {
  nombre: 'Monsterlings',
  filtros: [{ k: 'region', label: 'Región' }, { k: 'tipo', label: 'Tipo' }],
  datos: db => db.Monsterlings,
  tarjeta(x) {
    // Legendarios con borde dorado; el resto sin borde.
    const c = el('div', 'card ' + (norm(x.tipo) === 'legendario' ? 'leg' : 'sin-borde'));
    c.append(el('h3', 0, x.nombre), tags(['#' + x.nro, x.region, x.tipo]),
      el('div', 0, x['efecto de rango']), el('div', 'mut', x.link));
    return c;
  }
};
