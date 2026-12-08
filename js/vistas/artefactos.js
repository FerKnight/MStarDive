import { el, claseGrado } from '../utils.js';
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
    const c = el('div', 'card arti ' + claseGrado(x.grado));
    const foto = el('div', 'retrato');
    foto.append(imagen(RUTAS.artefactos + x.id + '.png', x.nombre, 'foto'));

    const nombre = el('h3', 0, x.nombre);
    nombre.title = x.nombre;

    // Tipo y subestadística, cada uno en su línea: así todas las tarjetas miden lo mismo.
    const datos = el('div', 'ats');
    [x.tipo, x.subestadistica].filter(Boolean).forEach(t => {
      const e = el('span', 'tag', t);
      e.title = t;
      datos.append(e);
    });

    c.append(foto, nombre, datos);
    if (x.habilidad) {
      const d = el('details');
      d.append(el('summary', 0, 'Habilidad'), el('div', 0, x.habilidad));
      c.append(d);
    }
    return c;
  }
};
