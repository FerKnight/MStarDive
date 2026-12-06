// Punto de entrada: navegación, barra de búsqueda/filtros y render de la vista activa.
import { $, el } from './utils.js';
import { cargarDB } from './datos.js';
import { VISTAS } from './vistas/index.js';
import { renderLista } from './vistas/lista.js';

let db, vista = VISTAS[0], f = { q: '' };

function nav() {
  const n = $('#nav');
  n.replaceChildren();
  VISTAS.forEach(v => {
    const b = el('button', v === vista ? 'on' : '', v.nombre);
    b.onclick = () => { vista = v; f = { q: '' }; dibujar(); };
    n.append(b);
  });
}

function barra() {
  const bar = el('div', 'bar');
  const q = el('input');
  q.placeholder = 'Buscar…';
  q.value = f.q;
  q.oninput = () => { f.q = q.value; contenido(); };
  bar.append(q);
  (vista.filtros || []).forEach(({ k, label }) => {
    const s = el('select');
    s.append(new Option(label + ': todos', ''));
    [...new Set((vista.datos(db) || []).map(x => String(x[k])))].sort().forEach(v => s.append(new Option(v, v)));
    s.value = f[k] || '';
    s.onchange = () => { f[k] = s.value; contenido(); };
    bar.append(s);
  });
  return bar;
}

function contenido() {
  $('#out').replaceChildren(vista.render ? vista.render(db, f) : renderLista(vista, db, f));
}

function dibujar() {
  nav();
  const out = el('div');
  out.id = 'out';
  $('#main').replaceChildren(barra(), out);
  contenido();
}

$('#dlgc').onclick = () => $('#dlg').close();

cargarDB().then(d => { db = d; dibujar(); })
  .catch(() => { $('#main').textContent = 'No se pudo cargar data/db.json. Publica la base de datos y abre la web desde GitHub Pages.'; });
