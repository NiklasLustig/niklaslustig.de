import { repertoire } from '../data/site';

// CONTENT-TODO-Einträge bleiben als Merkzettel in den Daten, erscheinen aber nie
// auf der Seite. Gruppen ohne Werke fallen weg.
export const gruppen = repertoire
  .map((g) => ({ ...g, works: g.works.filter((w) => !w.includes('CONTENT-TODO')) }))
  .filter((g) => g.works.length > 0);
