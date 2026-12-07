// Utilidades compartidas por todos los módulos.
export const $ = s => document.querySelector(s);

export const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export const el = (tag, clase, texto) => {
  const e = document.createElement(tag);
  if (clase) e.className = clase;
  if (texto != null && texto !== '') e.textContent = texto;
  return e;
};

export const by = (arr, k, v) => (arr || []).find(r => norm(r[k]) === norm(v));
export const rows = (arr, k, v) => (arr || []).filter(r => norm(r[k]) === norm(v));

// Clase de color según el elemento (Fuego, Hielo, Rayo, Tierra, Viento); vacío si no es un elemento.
const ELEMENTOS = ['fuego', 'hielo', 'rayo', 'tierra', 'viento'];
export const claseElem = s => (ELEMENTOS.includes(norm(s)) ? 'e-' + norm(s) : '');

// Clase de borde según el grado: 4 = lila, 5 = dorado.
export const claseGrado = g => (Number(g) === 5 ? 'g5' : Number(g) === 4 ? 'g4' : '');

export const tags = lista => {
  const d = el('div');
  lista.filter(Boolean).forEach(t => d.append(el('span', 'tag ' + claseElem(t), t)));
  return d;
};

export const sec = (padre, titulo) => padre.append(el('h4', 0, titulo));

export const has = (obj, q) => norm(Object.values(obj).join(' ')).includes(norm(q));

// Un elemento coincide si cumple la búsqueda (f.q) y cada filtro activo.
// Cada filtro puede ser un texto (selección simple) o una lista (selección múltiple); dentro de
// un mismo filtro basta con cumplir una opción. Los filtros con función `coincide` usan su propia regla.
export const coincide = (x, f, filtros = []) => (!f.q || has(x, f.q)) && Object.keys(f).every(k => {
  if (k === 'q') return true;
  const sel = Array.isArray(f[k]) ? f[k] : f[k] ? [f[k]] : [];
  if (!sel.length) return true;
  const def = filtros.find(d => d.k === k);
  return def && def.coincide ? sel.some(v => def.coincide(x, v)) : sel.includes(String(x[k]));
});
