// Imágenes del sitio. Cada tipo vive en su carpeta y se nombra con el id de la hoja (en minúsculas).
import { el, norm } from './utils.js';

export const RUTAS = {
  personajes: 'img/personajes/',       // <id>.png  icono del personaje (listados, equipos, tarjetas)
  perfiles: 'img/perfiles/',           // <id>.png  imagen del perfil (ventana del personaje)
  elementos: 'img/elementos/',         // fuego.png, hielo.png, rayo.png, tierra.png, viento.png
  artefactos: 'img/artefactos/',       // <id>.png
  monsterlings: 'img/monsterlings/',   // <id>.png
  equipamientos: 'img/equipamientos/'  // <id>_c.png, <id>_p.png, <id>_g.png, <id>_b.png
};

// Carga una imagen. Si no existe: prueba la ruta `alternativa` (si se indicó) y, si tampoco,
// muestra la inicial del nombre (o no muestra nada si ocultar = true).
export function imagen(ruta, texto, clase, ocultar, alternativa) {
  const i = new Image();
  i.loading = 'lazy';
  i.alt = texto || '';
  i.className = clase || '';
  i.src = ruta;
  i.onerror = () => {
    if (alternativa && !i.dataset.alt) { i.dataset.alt = '1'; i.src = alternativa; return; }
    if (ocultar) return i.remove();
    i.replaceWith(el('span', 'sin-img ' + (clase || ''), (texto || '?').trim().charAt(0).toUpperCase()));
  };
  return i;
}

// Retrato del personaje con el icono de su elemento dentro de la imagen.
// Con `perfil` usa la imagen del perfil y, si no existe, el icono de la lista.
export function retrato(p, extra, perfil) {
  const w = el('div', 'retrato ' + (extra || ''));
  const icono = RUTAS.personajes + p.id + '.png';
  w.append(
    imagen(perfil ? RUTAS.perfiles + p.id + '.png' : icono, p.nombre, 'foto', false, perfil ? icono : undefined),
    imagen(RUTAS.elementos + norm(p.elemento) + '.png', p.elemento, 'icono-elem', true)
  );
  return w;
}
