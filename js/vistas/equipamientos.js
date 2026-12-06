import { el, tags } from '../utils.js';

export default {
  nombre: 'Equipamientos',
  datos: db => db.Equipamientos,
  tarjeta(x) {
    const c = el('div', 'card');
    c.append(el('h3', 0, x.nombre), tags(['c', 'p', 'g', 'b'].filter(k => x[k]).map(k => k.toUpperCase())),
      el('div', 0, x['efecto 2p'] ? '2P: ' + x['efecto 2p'] : ''),
      el('div', 0, x['efecto 4p'] ? '4P: ' + x['efecto 4p'] : ''));
    return c;
  }
};
