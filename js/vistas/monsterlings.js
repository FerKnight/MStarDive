import { el, tags } from '../utils.js';

export default {
  nombre: 'Monsterlings',
  filtros: [{ k: 'region', label: 'Región' }, { k: 'tipo', label: 'Tipo' }],
  datos: db => db.Monsterlings,
  tarjeta(x) {
    const c = el('div', 'card');
    c.append(el('h3', 0, x.nombre), tags(['#' + x.nro, x.region, x.tipo]),
      el('div', 0, x['efecto de rango']), el('div', 'mut', x.link));
    return c;
  }
};
