// An event stays "upcoming" through the whole of its day, in Strasbourg time.
// Dates are compared as YYYY-MM-DD so the build machine's timezone doesn't matter.
const today = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());

export const isUpcoming = (date: Date) => date.toISOString().slice(0, 10) >= today();

// Splits an event's `details` text into paragraphs (blank lines) and each
// paragraph into plain text and [label](url) links.
export type DetailPart = { text: string; url?: string };
export const detailParagraphs = (details: string): DetailPart[][] =>
  details.split(/\n\s*\n/).map(para => {
    const parts: DetailPart[] = [];
    const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
    let last = 0;
    let m: RegExpExecArray | null;
    const text = para.trim();
    while ((m = re.exec(text))) {
      if (m.index > last) parts.push({ text: text.slice(last, m.index) });
      parts.push({ text: m[1], url: m[2] });
      last = m.index + m[0].length;
    }
    if (last < text.length) parts.push({ text: text.slice(last) });
    return parts;
  });
