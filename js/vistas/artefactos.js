import { el, tags, claseGrado } from '../utils.js';

export default {
  nombre: 'Artefactos',
  filtros: [{ k: 'tipo', label: 'Tipo' }, { k: 'grado', label: 'Grado' }],
  datos: db => db.Artefactos,
  tarjeta(x) {
    const c = el('div', 'card ' + claseGrado(x.grado));
    c.append(el('h3', 0, x.nombre), tags([x.tipo, '★' + x.grado, x.subestadistica]), el('div', 0, x.habilidad));
    return c;
  }
};
