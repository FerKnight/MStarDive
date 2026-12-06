import { el } from '../utils.js';
import { imagen, RUTAS } from '../imagen.js';

export default {
  nombre: 'Equipamientos',
  datos: db => db.Equipamientos,
  tarjeta(x) {
    const c = el('div', 'card');
    // Una imagen por pieza que existe en el set: C, P, G, B.
    const piezas = el('div', 'piezas');
    ['c', 'p', 'g', 'b'].filter(k => x[k]).forEach(k =>
      piezas.append(imagen(RUTAS.equipamientos + x.id + '_' + k + '.png', k.toUpperCase(), 'pieza')));
    c.append(el('h3', 0, x.nombre), piezas,
      el('div', 0, x['efecto 2p'] ? '2P: ' + x['efecto 2p'] : ''),
      el('div', 0, x['efecto 4p'] ? '4P: ' + x['efecto 4p'] : ''));
    return c;
  }
};
