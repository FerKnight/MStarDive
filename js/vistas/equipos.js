import { el, has, claseElem } from '../utils.js';

// Texto buscable de un equipo: elemento, personajes y monsterlings.
const texto = t => [t.elemento, ...t.equipo.flatMap(m => [m.personaje, ...m.monsterlings])].join(' ');
const filtrar = (db, f) => (db.Equipos || []).filter(t => !f.q || has({ a: texto(t) }, f.q));

export default {
  nombre: 'Equipos',
  datos: db => db.Equipos,
  coincidencias: (db, f) => filtrar(db, f).length,
  render(db, f) {
    const cont = el('div');
    const T = filtrar(db, f);
    [...new Set(T.map(t => t.elemento))].forEach(e => {
      cont.append(el('h4', claseElem(e), e));
      const g = el('div', 'cols');
      T.filter(t => t.elemento === e).forEach(t => {
        const c = el('div', 'card');
        t.equipo.forEach(m => c.append(el('div', 0, m.personaje + ' — ' + m.monsterlings.join(', '))));
        g.append(c);
      });
      cont.append(g);
    });
    if (!T.length) cont.append(el('p', 'mut', 'Sin resultados.'));
    return cont;
  }
};
