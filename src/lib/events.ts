// An event stays "upcoming" through the whole of its day, in Strasbourg time.
// Dates are compared as YYYY-MM-DD so the build machine's timezone doesn't matter.
const today = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());

export const isUpcoming = (date: Date) => date.toISOString().slice(0, 10) >= today();

// Splits a longer text (event `details`, project `tech`) into paragraphs (blank
// lines) and each paragraph into plain text, [label](url) links and `code`.
export type DetailPart = { text: string; url?: string; code?: boolean };
export const detailParagraphs = (details: string): DetailPart[][] =>
  details.split(/\n\s*\n/).map(para => {
    const parts: DetailPart[] = [];
    const re = /\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`/g;
    let last = 0;
    let m: RegExpExecArray | null;
    const text = para.trim();
    while ((m = re.exec(text))) {
      if (m.index > last) parts.push({ text: text.slice(last, m.index) });
      parts.push(m[3] !== undefined ? { text: m[3], code: true } : { text: m[1], url: m[2] });
      last = m.index + m[0].length;
    }
    if (last < text.length) parts.push({ text: text.slice(last) });
    return parts;
  });

// Event type as a short label ("Concert", "Atelier"…).
const typeLabels = {
  fr: { atelier: 'Atelier', 'chaos-lab': 'Chaos Lab', concert: 'Concert', jam: 'Jam', other: 'Évènement' },
  en: { atelier: 'Workshop', 'chaos-lab': 'Chaos Lab', concert: 'Concert', jam: 'Jam', other: 'Event' },
} as const;
export const typeLabel = (type: keyof typeof typeLabels.fr, lang: string) =>
  typeLabels[lang === 'en' ? 'en' : 'fr'][type] ?? type;

// "Le Shadok, 25 Presqu'île André Malraux, 67100 Strasbourg" → venue "Le Shadok" + address.
export const splitLocation = (location?: string) => {
  if (!location) return undefined;
  const [venue, ...rest] = location.split(',').map(s => s.trim());
  return { venue, address: rest.join(', ') };
};

// A participant line can carry a role: "Aurélie Verdun (scénographie)".
export const splitParticipant = (raw: string) => {
  const m = raw.match(/^(.*?)\s*\((.*?)\)\s*$/);
  return m ? { name: m[1], role: m[2] } : { name: raw.trim(), role: undefined };
};
