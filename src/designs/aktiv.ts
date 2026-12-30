// Welcher Entwurf live ist. Zum Wechseln in beiden Zeilen den Ordner tauschen:
// dirigat, saeulen oder treppe. Statische Pfade statt einer Auswahlliste, weil
// Astro sonst CSS und Schriften aller drei Entwürfe auf jede Seite packt.
export { default as Home } from './dirigat/Home.astro';
export { default as Shell } from './dirigat/Shell.astro';
