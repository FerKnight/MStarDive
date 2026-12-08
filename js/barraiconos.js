// Barra seleccionable de iconos (por ejemplo, los elementos). Se pueden marcar varios a la vez.
import { el, norm, claseElem } from './utils.js';
import { imagen, RUTAS } from './imagen.js';

export function barraIconos(valores, seleccion, alCambiar) {
  let sel = [...seleccion];
  const barra = el('div', 'iconos');
  valores.forEach(v => {
    const b = el('button', 'ico-btn ' + claseElem(v));
    b.type = 'button';
    b.title = v;
    b.append(imagen(RUTAS.elementos + norm(v) + '.png', v, 'ico', true), el('span', 0, v));
    b.classList.toggle('on', sel.includes(v));
    b.onclick = () => {
      sel = sel.includes(v) ? sel.filter(s => s !== v) : [...sel, v];
      b.classList.toggle('on', sel.includes(v));
      alCambiar(sel);
    };
    barra.append(b);
  });
  return barra;
}
