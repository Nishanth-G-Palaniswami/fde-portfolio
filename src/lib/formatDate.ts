const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

const FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-12-13" becomes "Dec 13, 2026". Throws on anything that is not YYYY-MM-DD. */
export function formatDate(iso: string): string {
  const m = ISO_DATE.exec(iso);
  if (!m) throw new Error(`formatDate expects YYYY-MM-DD, got "${iso}"`);
  const [, y, mo, d] = m;
  const date = new Date(Date.UTC(Number(y), Number(mo) - 1, Number(d)));
  if (date.getUTCMonth() !== Number(mo) - 1 || date.getUTCDate() !== Number(d)) {
    throw new Error(`formatDate got a date that does not exist: "${iso}"`);
  }
  return FORMAT.format(date);
}
