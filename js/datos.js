// Carga de la base de datos generada desde Google Sheets.
export async function cargarDB() {
  const r = await fetch('data/db.json', { cache: 'no-cache' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
