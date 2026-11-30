import { format } from "d3-format";

const mwFmt = format(",.0f");
const mwDecFmt = format(",.1f");
const pctFmt = format(".0f");
const compactFmt = format(".2s");

export function formatMW(mw: number | undefined, decimal = false): string {
  if (mw === undefined || Number.isNaN(mw)) return "—";
  return (decimal ? mwDecFmt(mw) : mwFmt(mw)) + " MW";
}

export function formatPct(pct: number | undefined): string {
  if (pct === undefined || Number.isNaN(pct)) return "—";
  return pctFmt(pct) + "%";
}

export function formatCompactMW(mw: number): string {
  return compactFmt(mw).replace("G", "B") + "W";
}

export function formatCount(n: number): string {
  return format(",.0f")(n);
}

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** "2026-11-30T00:00:00Z" → "30 NOV 2026". Falls back to the raw date part. */
export function formatAsOf(iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return iso.slice(0, 10);
  return `${parseInt(m[3], 10)} ${MONTHS[parseInt(m[2], 10) - 1]} ${m[1]}`;
}

export function formatTicker(t: string): string {
  return t.toUpperCase();
}
