// Render genérico: filtra los datos de una vista y dibuja una tarjeta por elemento.
import { el, coincide } from '../utils.js';

// Cantidad de coincidencias de una vista (usado por la búsqueda global).
export const contar = (vista, db, f) =>
  vista.coincidencias ? vista.coincidencias(db, f) : (vista.datos(db) || []).filter(x => coincide(x, f, vista.filtros)).length;

export function renderLista(vista, db, f) {
  const r = (vista.datos(db) || []).filter(x => coincide(x, f, vista.filtros));
  const g = el('div', vista.clase || '');
  r.forEach(x => g.append(vista.tarjeta(x, db)));
  if (!r.length) g.append(el('p', 'mut', 'Sin resultados.'));
  return g;
}
