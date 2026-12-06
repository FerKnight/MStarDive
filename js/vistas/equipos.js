import { el, has, claseElem } from '../utils.js';

export default {
  nombre: 'Equipos',
  datos: db => db.Equipos,
  render(db, f) {
    const cont = el('div');
    const T = (db.Equipos || []).filter(t => !f.q || has({ a: JSON.stringify(t) }, f.q));
    [...new Set(T.map(t => t.elemento))].forEach(e => {
      cont.append(el('h4', claseElem(e), e));
      const g = el('div', 'cols');
      T.filter(t => t.elemento === e).forEach(t => {
        const c = el('div', 'card ' + claseElem(t.elemento));
        t.equipo.forEach(m => c.append(el('div', 0, m.personaje + ' — ' + m.monsterlings.join(', '))));
        g.append(c);
      });
      cont.append(g);
    });
    if (!T.length) cont.append(el('p', 'mut', 'Sin resultados.'));
    return cont;
  }
};
