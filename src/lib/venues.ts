// Practical info for the places we often play at, shown in an event's "Where" box when its `location` starts
// with the venue's name. Add a venue here once and every event there gets it. Check facts at the source:
// public transport on cts-strasbourg.eu, accessibility on acceslibre.beta.gouv.fr.
export interface Venue {
  name: RegExp;                          // matched against the start of the event's location
  transit?: { fr: string; en: string };  // nearest public transport
  access?: string;                       // accessibility sheet (acceslibre)
  site?: string;                         // the venue's own website
}

export const venues: Venue[] = [
  {
    name: /^le shadok\b/i,
    transit: { fr: 'Tram A et E, arrêt Winston Churchill', en: 'Tram A and E, Winston Churchill stop' },
    access: 'https://acceslibre.beta.gouv.fr/app/67-strasbourg/a/numerique/erp/le-shadok/',
    site: 'https://www.shadok.strasbourg.eu/',
  },
];

export const venueFor = (location?: string) => location ? venues.find(v => v.name.test(location.trim())) : undefined;
