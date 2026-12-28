const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-12-13" becomes "Dec 2026". Throws on anything that is not a real YYYY-MM-DD date. */
export function formatMonth(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  if (
    !ISO_DATE.test(iso) ||
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== iso
  ) {
    throw new Error(`formatMonth expects a real YYYY-MM-DD date, got "${iso}"`);
  }
  return FORMAT.format(date);
}
