// PWA: registro del service worker y botón "Instalar".
// - Chrome/Edge (Windows, Linux, Android): botón que abre el cuadro de instalación del navegador.
// - iPhone/iPad (Safari): no existe ese cuadro, así que el botón muestra cómo añadirla a la pantalla de inicio.
import { $, el } from './utils.js';

let evento = null;
const esIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const instalada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

function ayudaIOS() {
  const b = $('#dlgb');
  b.replaceChildren(
    el('h2', 0, 'Instalar en iPhone o iPad'),
    el('p', 0, '1. Abre esta web en Safari.'),
    el('p', 0, '2. Pulsa el botón Compartir (el cuadrado con una flecha hacia arriba).'),
    el('p', 0, '3. Elige «Añadir a pantalla de inicio».')
  );
  $('#dlg').showModal();
}

export function iniciarPWA() {
  const btn = $('#instalar');
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  if (instalada()) return;

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); evento = e; btn.hidden = false; });
  window.addEventListener('appinstalled', () => { evento = null; btn.hidden = true; });
  if (esIOS) btn.hidden = false;

  btn.onclick = async () => {
    if (evento) {
      evento.prompt();
      await evento.userChoice;
      evento = null;
      btn.hidden = true;
    } else {
      ayudaIOS();
    }
  };
}

// Deja guardados para uso sin conexión los archivos que la página ya cargó.
export async function precachear() {
  if (!('serviceWorker' in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.ready;
    const urls = new Set([location.href.split('#')[0]]);
    performance.getEntriesByType('resource').forEach(r => urls.add(r.name));
    urls.add(new URL('manifest.webmanifest', location.href).href);
    if (reg.active) reg.active.postMessage({ tipo: 'cachear', urls: [...urls].filter(u => u.startsWith(location.origin)) });
  } catch (e) {}
}
