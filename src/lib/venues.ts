// Practical info for the places we often play at, shown in an event's "Where" box when its `location` starts
// with the venue's name. Add a venue here once and every event there gets it. Check facts at the source:
// public transport on cts-strasbourg.eu, accessibility on acceslibre.beta.gouv.fr.
export interface Venue {
  name: RegExp;                          // matched against the start of the event's location
  transit?: { fr: string; en: string };  // nearest public transport
  access?: string;                       // accessibility sheet (acceslibre)
  site?: string;                         // the venue's own website
  partner?: { fr: string; en: string };  // a partner venue: a line on every event there
}

export const venues: Venue[] = [
  {
    name: /^le shadok\b/i,
    transit: { fr: 'Tram A et E, arrêt Winston Churchill', en: 'Tram A and E, Winston Churchill stop' },
    access: 'https://acceslibre.beta.gouv.fr/app/67-strasbourg/a/numerique/erp/le-shadok/',
    site: 'https://www.shadok.strasbourg.eu/',
    partner: {
      fr: 'Le Shadok, fabrique du numérique à Strasbourg, est notre partenaire : un lieu avec qui nous avons le plaisir de travailler, de poursuivre notre réflexion et de développer ensemble l’art numérique.',
      en: 'Le Shadok, Strasbourg’s digital factory, is our partner: a place we enjoy working with, where we keep thinking together and grow our work on digital art.',
    },
  },
];

export const venueFor = (location?: string) => location ? venues.find(v => v.name.test(location.trim())) : undefined;
