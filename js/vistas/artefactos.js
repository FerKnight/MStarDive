import { el, tags, claseGrado } from '../utils.js';
import { imagen, RUTAS } from '../imagen.js';
import { filtroElementoEn } from '../filtros.js';

export default {
  nombre: 'Artefactos',
  clase: 'grid arriba',   // cuadrícula como en Personajes; al expandir una tarjeta no estira las demás
  filtros: [
    { k: 'grado', label: 'Grado' },
    filtroElementoEn('habilidad'),   // el elemento aparece escrito en la habilidad
    { k: 'tipo', label: 'Tipo' }
  ],
  datos: db => db.Artefactos,
  tarjeta(x) {
    const c = el('div', 'card ' + claseGrado(x.grado));
    const foto = el('div', 'retrato');
    foto.append(imagen(RUTAS.artefactos + x.id + '.png', x.nombre, 'foto'));
    c.append(foto, el('h3', 0, x.nombre), tags([x.tipo, x.subestadistica]));
    if (x.habilidad) {
      const d = el('details');
      d.append(el('summary', 0, 'Habilidad'), el('div', 0, x.habilidad));
      c.append(d);
    }
    return c;
  }
};
