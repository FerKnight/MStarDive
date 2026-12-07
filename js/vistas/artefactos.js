import { el, tags, claseGrado } from '../utils.js';
import { imagen, RUTAS } from '../imagen.js';
import { filtroElementoEn } from '../filtros.js';

export default {
  nombre: 'Artefactos',
  filtros: [
    { k: 'grado', label: 'Grado' },
    filtroElementoEn('habilidad'),   // el elemento aparece escrito en la habilidad
    { k: 'tipo', label: 'Tipo' }
  ],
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
