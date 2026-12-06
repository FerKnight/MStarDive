import { el, tags, claseGrado } from '../utils.js';
import { imagen, RUTAS } from '../imagen.js';

export default {
  nombre: 'Artefactos',
  filtros: [{ k: 'tipo', label: 'Tipo' }, { k: 'grado', label: 'Grado' }],
  datos: db => db.Artefactos,
  tarjeta(x) {
    const c = el('div', 'card ' + claseGrado(x.grado));
    const cab = el('div', 'fila'), info = el('div');
    info.append(el('h3', 0, x.nombre), tags([x.tipo, x.subestadistica]));
    cab.append(imagen(RUTAS.artefactos + x.id + '.png', x.nombre, 'mini'), info);
    c.append(cab, el('div', 0, x.habilidad));
    return c;
  }
};
