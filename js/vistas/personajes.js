import { el, tags, claseGrado } from '../utils.js';
import { retrato } from '../imagen.js';
import { abrirDetalle } from '../detalle.js';

export default {
  nombre: 'Personajes',
  clase: 'grid',
  filtros: [{ k: 'elemento', label: 'Elemento' }, { k: 'tipo', label: 'Tipo' }, { k: 'grado', label: 'Grado' }],
  datos: db => db.Personajes,
  tarjeta(x, db) {
    const c = el('div', 'card click ' + claseGrado(x.grado));
    c.append(retrato(x), el('h3', 0, x.nombre), tags([x.tipo]), el('div', 'mut', x.rango));
    c.onclick = () => abrirDetalle(x, db);
    return c;
  }
};
