import { NAME, ROLE, CITY, EMAIL } from '../data/site';
import { kommende } from './concerts';

// Person und kommende Konzerte als strukturierte Daten für Suchmaschinen.
export const personJsonLd = (site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: NAME,
  jobTitle: ROLE,
  url: site.href,
  image: new URL('/images/og.jpg', site).href,
  email: `mailto:${EMAIL}`,
  address: { '@type': 'PostalAddress', addressLocality: CITY, addressCountry: 'DE' },
  performerIn: kommende.map((c) => ({
    '@type': 'MusicEvent',
    name: c.title,
    startDate: `${c.date}T${c.time}:00`,
    eventStatus: 'https://schema.org/EventScheduled',
    location: { '@type': 'Place', name: c.venue, address: c.city },
    performer: { '@type': 'Person', name: NAME },
  })),
});
