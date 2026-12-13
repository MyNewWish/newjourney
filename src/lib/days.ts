// Journey day maths, shared by the build-time model and the browser's live Day N.
// shortcut: counts UTC calendar days, upgrade if a Pacific-time cutoff matters
export const DAY_MS = 86_400_000;

// UTC epoch day of an ISO date or timestamp.
export const epochDay = (iso: string) => Math.floor(Date.parse(iso) / DAY_MS);

// Day N at `now` (epoch ms), where `startDate` is Day 0.
export const daysSince = (startDate: string, now: number) => Math.floor(now / DAY_MS) - epochDay(startDate);
