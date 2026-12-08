import { el } from '../utils.js';
import { imagen, RUTAS } from '../imagen.js';
import { filtroElementoEn } from '../filtros.js';

const PIEZAS = ['c', 'p', 'g', 'b'];
const nPiezas = x => PIEZAS.filter(k => x[k]).length;

export default {
  nombre: 'Equipamientos',
  filtros: [
    // Cantidad de piezas que tiene el set (columnas C, P, G, B de la hoja).
    { k: 'piezas', label: 'Piezas', opciones: ['2 piezas', '4 piezas'], coincide: (x, v) => nPiezas(x) === parseInt(v) },
    filtroElementoEn('efecto 2p', 'efecto 4p')   // el elemento aparece escrito en el efecto
  ],
  datos: db => db.Equipamientos,
  tarjeta(x) {
    const c = el('div', 'card');
    // Una imagen por pieza que existe en el set: C, P, G, B.
    const piezas = el('div', 'piezas');
    PIEZAS.filter(k => x[k]).forEach(k =>
      piezas.append(imagen(RUTAS.equipamientos + x.id + '_' + k + '.png', k.toUpperCase(), 'pieza')));
    c.append(el('h3', 0, x.nombre), piezas,
      el('div', 0, x['efecto 2p'] ? '2 piezas: ' + x['efecto 2p'] : ''),
      el('div', 0, x['efecto 4p'] ? '4 piezas: ' + x['efecto 4p'] : ''));
    return c;
  }
};
