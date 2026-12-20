/** "2026-12-24" as "24 Dec 2026", the same in every time zone. */
export const shortDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
