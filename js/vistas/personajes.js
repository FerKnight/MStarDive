import { el, tags, claseElem } from '../utils.js';
import { abrirDetalle } from '../detalle.js';

export default {
  nombre: 'Personajes',
  clase: 'grid',
  filtros: [{ k: 'elemento', label: 'Elemento' }, { k: 'tipo', label: 'Tipo' }, { k: 'grado', label: 'Grado' }],
  datos: db => db.Personajes,
  tarjeta(x, db) {
    const c = el('div', 'card click ' + claseElem(x.elemento));
    c.append(el('h3', 0, x.nombre), tags([x.elemento, x.tipo, '★' + x.grado]), el('div', 'mut', x.rango));
    c.onclick = () => abrirDetalle(x, db);
    return c;
  }
};
