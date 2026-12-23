// Visor para ver una imagen ampliada. Se cierra al pulsar la imagen, el fondo o con Esc
// (Esc solo cierra el visor; la ventana del personaje que está debajo se mantiene).
import { el } from './utils.js';

let visor;

export function ampliar(src, alt, clase) {
  if (!visor) {
    visor = el('dialog', 'visor');
    visor.append(new Image());
    visor.onclick = () => visor.close();
    document.body.append(visor);
  }
  const img = visor.querySelector('img');
  img.src = src;
  img.alt = alt || '';
  img.className = clase || '';
  visor.showModal();
}
