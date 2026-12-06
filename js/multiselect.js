// Filtro de selección múltiple: botón que abre una lista de casillas.
import { el } from './utils.js';

// Cierra los menús abiertos al pulsar fuera de ellos.
document.addEventListener('click', e => {
  document.querySelectorAll('.ms.abierto').forEach(m => { if (!m.contains(e.target)) m.classList.remove('abierto'); });
});

export function multiselect(label, valores, seleccion, alCambiar) {
  let sel = [...seleccion];
  const w = el('div', 'ms'), b = el('button', 'ms-btn'), p = el('div', 'ms-panel');
  b.type = 'button';

  const texto = () => {
    b.textContent = label + (sel.length ? ' (' + sel.length + ')' : '') + ' ▾';
    b.classList.toggle('activo', sel.length > 0);
  };

  valores.forEach(v => {
    const l = el('label'), c = el('input');
    c.type = 'checkbox';
    c.value = v;
    c.checked = sel.includes(v);
    c.onchange = () => {
      sel = [...p.querySelectorAll('input:checked')].map(i => i.value);
      texto();
      alCambiar(sel);
    };
    l.append(c, document.createTextNode(v));
    p.append(l);
  });

  b.onclick = () => w.classList.toggle('abierto');
  texto();
  w.append(b, p);
  return w;
}
