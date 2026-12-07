// Piezas reutilizables para definir filtros de las vistas.
import { norm } from './utils.js';

export const ELEMENTOS = ['Fuego', 'Hielo', 'Rayo', 'Tierra', 'Viento'];

// Regla: el texto de la opción aparece dentro de alguno de los campos indicados.
export const enTexto = (...campos) => (x, v) =>
  norm(campos.map(c => x[c] ?? '').join(' ')).includes(norm(v));

// Filtro "Elemento" para pestañas donde el elemento solo aparece escrito en un texto.
export const filtroElementoEn = (...campos) => ({
  k: 'elemTexto', label: 'Elemento', opciones: ELEMENTOS, coincide: enTexto(...campos)
});
