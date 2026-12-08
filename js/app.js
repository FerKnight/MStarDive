// Punto de entrada: navegación, filtros y render de la vista activa.
// El buscador (#q) está en el encabezado y es global: con texto escrito busca en todas las pestañas.
import { $, el } from './utils.js';
import { cargarDB } from './datos.js';
import { VISTAS } from './vistas/index.js';
import { renderLista, contar } from './vistas/lista.js';
import { recargaTotal } from './refrescar.js';
import { multiselect } from './multiselect.js';
import { barraIconos } from './barraiconos.js';
import { iniciarPWA, precachear } from './pwa.js';

// La pestaña activa se recuerda mientras la pestaña del navegador siga abierta:
// al recargar se mantiene; al cerrar y volver a abrir la web se empieza en Personajes.
const CLAVE = 'stardive.pestana';
const guardada = () => { try { return sessionStorage.getItem(CLAVE); } catch (e) { return null; } };
const guardar = n => { try { sessionStorage.setItem(CLAVE, n); } catch (e) {} };

let db, vista = VISTAS.find(v => v.nombre === guardada()) || VISTAS[0], f = { q: '' };

function nav() {
  const n = $('#nav');
  n.replaceChildren();
  VISTAS.forEach(v => {
    const b = el('button', v === vista ? 'on' : '', v.nombre);
    b.onclick = () => { vista = v; guardar(v.nombre); f = { q: '' }; $('#q').value = ''; dibujar(); };
    n.append(b);
  });
}

// Valores que no cuentan como "región nombrada".
const SIN_NOMBRE = /^(-|—|n\/?a|ninguna?|sin regi[oó]n)$/i;

// Opciones de un filtro: las definidas en la vista o, si no hay, los valores distintos de la hoja.
function opcionesDe(d) {
  if (d.opciones) return d.opciones;
  const vistos = (vista.datos(db) || []).map(x => x[d.k])
    .filter(v => v !== undefined && v !== null && String(v).trim() !== '')
    .map(v => String(v).trim())
    .filter(v => !(d.soloNombrados && SIN_NOMBRE.test(v)));
  return [...new Set(vistos)].sort();
}

// Filtros con 3 o más opciones: selección múltiple. Con menos: lista simple.
function filtros() {
  const bar = $('#filtros');
  bar.replaceChildren();
  (vista.filtros || []).forEach(d => {
    const { k, label } = d, valores = opcionesDe(d);
    if (d.iconos) {
      bar.append(barraIconos(valores, f[k] || [], sel => { f[k] = sel; contenido(); }, d.unico));
      return;
    }
    if (valores.length >= 3) {
      bar.append(multiselect(label, valores, f[k] || [], sel => { f[k] = sel; contenido(); }));
      return;
    }
    const s = el('select');
    s.append(new Option(label, ''));
    valores.forEach(v => s.append(new Option(v, v)));
    s.value = f[k] || '';
    s.onchange = () => { f[k] = s.value; contenido(); };
    bar.append(s);
  });
  // Botón disponible en todas las pestañas: borra filtros y búsqueda.
  const limpiar = el('button', 'limpiar', 'Limpiar filtros');
  limpiar.id = 'limpiar';
  limpiar.type = 'button';
  limpiar.onclick = () => { f = { q: '' }; $('#q').value = ''; dibujar(); };
  bar.append(limpiar);
}

// Los filtros "únicos" (un solo elemento a la vez) siempre tienen una opción marcada por defecto.
const esUnico = k => (vista.filtros || []).some(d => d.k === k && d.unico);

function predeterminados() {
  (vista.filtros || []).filter(d => d.unico && !(f[d.k] && f[d.k].length)).forEach(d => {
    const ops = opcionesDe(d), datos = vista.datos(db) || [];
    f[d.k] = [ops.find(o => datos.some(x => d.coincide(x, o))) || ops[0]];   // primera opción que tenga datos
  });
}

// Hay algo que limpiar si existe búsqueda o algún filtro con valor (sin contar los únicos).
const hayFiltros = () => Object.keys(f).some(k =>
  k === 'q' ? f.q : esUnico(k) ? false : Array.isArray(f[k]) ? f[k].length : f[k]);

// Búsqueda global: una sección por pestaña con sus coincidencias (los filtros no se aplican).
function resultadosGlobales() {
  const g = { q: f.q }, cont = el('div');
  let total = 0;
  VISTAS.forEach(v => {
    const n = contar(v, db, g);
    if (!n) return;
    total += n;
    cont.append(el('h4', 0, v.nombre + ' (' + n + ')'), v.render ? v.render(db, g) : renderLista(v, db, g));
  });
  if (!total) cont.append(el('p', 'mut', 'Sin resultados.'));
  return cont;
}

function contenido() {
  $('#filtros').classList.toggle('buscando', !!f.q);
  $('#limpiar').disabled = !hayFiltros();
  $('#main').replaceChildren(f.q ? resultadosGlobales()
    : vista.render ? vista.render(db, f) : renderLista(vista, db, f));
}

function dibujar() {
  nav();
  predeterminados();
  filtros();
  contenido();
}

$('#q').oninput = () => { f.q = $('#q').value.trim(); if (db) contenido(); };
$('#dlgc').onclick = () => $('#dlg').close();
// Pulsar fuera de la ventana también la cierra (se comparan las coordenadas del clic con el recuadro).
$('#dlg').addEventListener('click', e => {
  const r = e.currentTarget.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close();
});
$('#marca').onclick = () => { $('#main').textContent = 'Actualizando…'; recargaTotal(); };

iniciarPWA();

cargarDB().then(d => { db = d; dibujar(); precachear(); })
  .catch(() => { $('#main').textContent = 'No se pudo cargar data/db.json. Publica la base de datos y abre la web desde GitHub Pages.'; });
