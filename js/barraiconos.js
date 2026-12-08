// Barra seleccionable de iconos (por ejemplo, los elementos).
// Por defecto se pueden marcar varios; con `unico` solo uno a la vez y no se puede dejar sin marcar.
import { el, norm, claseElem } from './utils.js';
import { imagen, RUTAS } from './imagen.js';

export function barraIconos(valores, seleccion, alCambiar, unico = false) {
  let sel = [...seleccion];
  const barra = el('div', 'iconos'), botones = [];
  valores.forEach(v => {
    const b = el('button', 'ico-btn ' + claseElem(v));
    b.type = 'button';
    b.title = v;
    b.append(imagen(RUTAS.elementos + norm(v) + '.png', v, 'ico', true), el('span', 0, v));
    b.classList.toggle('on', sel.includes(v));
    b.onclick = () => {
      sel = unico ? [v] : sel.includes(v) ? sel.filter(s => s !== v) : [...sel, v];
      botones.forEach(([x, bt]) => bt.classList.toggle('on', sel.includes(x)));
      alCambiar(sel);
    };
    botones.push([v, b]);
    barra.append(b);
  });
  return barra;
}
