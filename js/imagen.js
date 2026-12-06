// Imágenes del sitio. Cada tipo vive en su carpeta y se nombra con el id de la hoja (en minúsculas).
import { el, norm } from './utils.js';

export const RUTAS = {
  personajes: 'img/personajes/',       // <id>.png
  elementos: 'img/elementos/',         // fuego.png, hielo.png, rayo.png, tierra.png, viento.png
  artefactos: 'img/artefactos/',       // <id>.png
  monsterlings: 'img/monsterlings/',   // <id>.png
  equipamientos: 'img/equipamientos/'  // <id>_c.png, <id>_p.png, <id>_g.png, <id>_b.png
};

// Si la imagen no existe se muestra la inicial del nombre (o nada, si ocultar = true).
export function imagen(ruta, texto, clase, ocultar) {
  const i = new Image();
  i.loading = 'lazy';
  i.alt = texto || '';
  i.className = clase || '';
  i.src = ruta;
  i.onerror = () => {
    if (ocultar) return i.remove();
    i.replaceWith(el('span', 'sin-img ' + (clase || ''), (texto || '?').trim().charAt(0).toUpperCase()));
  };
  return i;
}

// Retrato del personaje con el icono de su elemento dentro de la imagen.
export function retrato(p, extra) {
  const w = el('div', 'retrato ' + (extra || ''));
  w.append(
    imagen(RUTAS.personajes + p.id + '.png', p.nombre, 'foto'),
    imagen(RUTAS.elementos + norm(p.elemento) + '.png', p.elemento, 'icono-elem', true)
  );
  return w;
}
