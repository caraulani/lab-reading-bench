/* A small unit reader for scoring. It turns a unit string such as "mcg/kg/min", "µmol/L", "mL/hr" or "mg per dose" into a
   scale and a dimension, so an answer given as 0.25 mg where 250 mcg was asked is scored on its value, and an answer in a
   unit of another kind (mg where mL was asked, % where mmol/mol was asked) is a unit error.

   Only SI prefixes and fixed definitions are used: k 10^3, d 10^-1, c 10^-2, m 10^-3, µ/u/mc 10^-6, n 10^-9, p 10^-12;
   1 h = 60 min; 1 day = 1440 min. "%" is its own dimension and is never converted to a fraction. */
export type Parsed = { scale: number; dim: string };

const PREFIX: Record<string, number> = { "": 1, k: 1e3, d: 1e-1, c: 1e-2, m: 1e-3, u: 1e-6, n: 1e-9, p: 1e-12 };
const BASE: Record<string, [string, number]> = { g: ["g", 1], l: ["L", 1], mol: ["mol", 1], min: ["min", 1], h: ["min", 60], day: ["min", 1440] };

function token(t: string): { base: string; scale: number } | null {
  if (t === "min" || t === "h" || t === "day") return { base: BASE[t][0], scale: BASE[t][1] };
  for (const b of ["mol", "g", "l"]) {
    if (t.endsWith(b)) {
      const p = t.slice(0, t.length - b.length);
      if (p in PREFIX) return { base: BASE[b][0], scale: PREFIX[p] * BASE[b][1] };
    }
  }
  return null;
}

export function normalizeUnit(u: string): string {
  let s = u.trim().toLowerCase()
    .replace(/micrograms?/g, "ug").replace(/milligrams?/g, "mg").replace(/millilit(?:re|er)s?/g, "ml").replace(/micromol(?:es)?/g, "umol").replace(/millimol(?:es)?/g, "mmol")
    .replace(/[µμ]/g, "u").replace(/\bmc(?=g\b)/g, "u").replace(/mcg/g, "ug")
    .replace(/\bper\b/g, "/").replace(/\s+/g, "")
    .replace(/minutes?|mins/g, "min").replace(/hours?|hrs?/g, "h").replace(/days?/g, "day").replace(/24h$/, "day")
    .replace(/litres?|liters?/g, "l").replace(/grams?/g, "g").replace(/\bcc\b/g, "ml");
  s = s.replace(/\/(dose|each|injection|administration)$/g, "").replace(/(eachdose|perdose)$/g, "");
  s = s.replace(/^\((.*)\)$/, "$1");
  return s;
}

/** null when the unit cannot be read */
export function parseUnit(u: string): Parsed | null {
  const s = normalizeUnit(u);
  if (!s) return null;
  if (s === "%") return { scale: 1, dim: "%" };
  const parts = s.split("/");
  const exp: Record<string, number> = {};
  let scale = 1;
  for (let i = 0; i < parts.length; i++) {
    const tk = parts[i] === "kg" ? { base: "kgbody", scale: 1 } : token(parts[i]);
    if (!tk) return null;
    // kg in a denominator is body weight (mcg/kg/min), kept as its own dimension
    if (parts[i] === "kg" && i === 0) { exp["g"] = (exp["g"] ?? 0) + 1; scale *= 1e3; continue; }
    const sign = i === 0 ? 1 : -1;
    exp[tk.base] = (exp[tk.base] ?? 0) + sign;
    scale *= sign === 1 ? tk.scale : 1 / tk.scale;
  }
  const dim = Object.keys(exp).filter((k) => exp[k] !== 0).sort().map((k) => `${k}^${exp[k]}`).join(".") || "1";
  return { scale, dim };
}

/** the value converted into the asked unit, or null when the given unit is unreadable or of another kind */
export function convertTo(value: number, given: string, asked: string): number | null {
  const a = parseUnit(asked);
  let g = parseUnit(given);
  if (!a) throw new Error(`answer key unit not readable: ${asked}`);
  // a bare mass or volume where a daily amount was asked ("mg" for "mg/day") is read as per day
  if (g && a.dim !== g.dim && /\/day$/.test(normalizeUnit(asked)) && !normalizeUnit(given).includes("/")) g = parseUnit(given + "/day");
  // and a daily amount where a bare amount was asked ("mg/day" for "the total daily dose in mg") is read as that amount
  if (g && a.dim !== g.dim && !normalizeUnit(asked).includes("/") && /\/day$/.test(normalizeUnit(given))) g = parseUnit(normalizeUnit(given).replace(/\/day$/, ""));
  if (!g || g.dim !== a.dim) return null;
  return (value * g.scale) / a.scale;
}
