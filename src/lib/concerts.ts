import { getCollection } from 'astro:content';

// Ein Ort für die Trennung in kommende und vergangene Termine. «Heute» ist der
// Zeitpunkt des Builds in Berliner Zeit, nicht UTC.
const heute = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());

const alle = (await getCollection('concerts')).map((c) => c.data);

export const kommende = alle
  .filter((c) => c.date >= heute)
  .sort((a, b) => a.date.localeCompare(b.date));

export const vergangene = alle
  .filter((c) => c.date < heute)
  .sort((a, b) => b.date.localeCompare(a.date));

const zeit = (d: string) => new Date(d + 'T12:00:00Z');
const f = (o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('de-DE', { ...o, timeZone: 'Europe/Berlin' });

/** «So., 27. September 2026» */
export const datumLang = (d: string) =>
  f({ weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }).format(zeit(d));
/** Einzelteile für Layouts, die Tag, Monat und Jahr getrennt setzen. */
export const datumTeile = (d: string) => ({
  tag: f({ day: 'numeric' }).format(zeit(d)),
  monat: f({ month: 'long' }).format(zeit(d)),
  jahr: f({ year: 'numeric' }).format(zeit(d)),
});
