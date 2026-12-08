// Equivale a Ctrl+F5: vuelve a descargar página, estilos, scripts, imágenes y datos sin usar la caché.
export async function recargaTotal() {
  const urls = new Set([location.href.split('#')[0]]);
  performance.getEntriesByType('resource').forEach(r => urls.add(r.name));
  const propias = [...urls].filter(u => u.startsWith(location.origin));
  await Promise.allSettled(propias.map(u => fetch(u, { cache: 'reload' })));
  if ('caches' in window) {
    try { await Promise.all((await caches.keys()).map(k => caches.delete(k))); } catch (e) {}
  }
  // Busca una versión nueva del service worker antes de recargar.
  try { const reg = await navigator.serviceWorker?.getRegistration(); await reg?.update(); } catch (e) {}
  location.reload();
}
