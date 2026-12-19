/** Hafez ghazals from Ganjoor, used for Yalda fal. There are 495 ghazals in the Divan. */

export const HAFEZ_GHAZAL_COUNT = 495;

/** Ganjoor poem ids for Hafez ghazals run from 2130 (ghazal 1) to 2624 (ghazal 495). */
export const HAFEZ_FIRST_POEM_ID = 2130;

const GANJOOR_POEM_URL = 'https://api.ganjoor.net/api/ganjoor/poem';
const GANJOOR_DATA_URL =
  'https://raw.githubusercontent.com/ganjoor/ganjoor-data/main/poets/hafez/ghazal';

export type HafezFortuneReading = {
  id: number;
  number: number;
  title: string;
  poem: string[];
  meaning: string;
};

/** Pairs ghazal lines into couplets. An odd leftover line stays alone. */
export function coupletsOf(lines: string[]): [string, string | null][] {
  const couplets: [string, string | null][] = [];
  for (let i = 0; i < lines.length; i += 2) {
    couplets.push([lines[i] ?? '', lines[i + 1] ?? null]);
  }
  return couplets;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function cleanText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ').trim();
}

function cleanMeaning(value: unknown): string {
  const text = cleanText(typeof value === 'string' ? value.replace(/\s+/g, ' ') : '');
  return text.replace(/^هوش مصنوعی:\s*/u, '');
}

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

function westernDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const persian = PERSIAN_DIGITS.indexOf(digit);
    if (persian >= 0) return String(persian);
    const arabic = ARABIC_DIGITS.indexOf(digit);
    return arabic >= 0 ? String(arabic) : digit;
  });
}

function asGhazalNumber(value: number): number | null {
  return Number.isInteger(value) && value >= 1 && value <= HAFEZ_GHAZAL_COUNT ? value : null;
}

function ghazalNumberFromUrl(value: unknown): number | null {
  if (typeof value !== 'string') return null;
  const match = westernDigits(value).match(/sh(\d+)\s*$/i);
  return match ? asGhazalNumber(Number(match[1])) : null;
}

function ghazalNumberFromTitle(value: unknown): number | null {
  if (typeof value !== 'string') return null;
  const match = westernDigits(value).match(/(\d+)\s*$/);
  return match ? asGhazalNumber(Number(match[1])) : null;
}

function poemIdForGhazal(number: number): number {
  return HAFEZ_FIRST_POEM_ID + number - 1;
}

function verseLines(verses: unknown): string[] {
  if (!Array.isArray(verses)) return [];
  const lines: { order: number; text: string }[] = [];
  for (const verse of verses) {
    if (!isRecord(verse)) continue;
    const text = cleanText(verse.text ?? verse.Text);
    if (!text) continue;
    const orderValue = verse.vOrder ?? verse.VOrder;
    const order = typeof orderValue === 'number' ? orderValue : lines.length + 1;
    lines.push({ order, text });
  }
  return lines.sort((a, b) => a.order - b.order).map((line) => line.text);
}

function linesFromPlainText(value: unknown): string[] {
  if (typeof value !== 'string') return [];
  return value
    .split(/\r?\n/)
    .map((line) => cleanText(line))
    .filter(Boolean);
}

/** Turns a Ganjoor live-API or ganjoor-data JSON poem into a fortune reading. */
export function parseHafezPoem(json: unknown): HafezFortuneReading | null {
  if (!isRecord(json)) return null;

  const poem = verseLines(json.verses ?? json.Verses);
  const fallbackPoem = poem.length > 0 ? poem : linesFromPlainText(json.plainText ?? json.PlainText);
  if (fallbackPoem.length === 0) return null;

  const number =
    ghazalNumberFromUrl(json.fullUrl ?? json.FullUrl ?? json.urlSlug ?? json.UrlSlug) ??
    ghazalNumberFromTitle(json.title ?? json.Title);
  if (number === null) return null;

  const idValue = json.id ?? json.Id;
  const id = typeof idValue === 'number' ? idValue : poemIdForGhazal(number);
  const title = fallbackPoem[0] ?? cleanText(json.title ?? json.Title);
  const meaning = cleanMeaning(json.poemSummary ?? json.PoemSummary);

  return { id, number, title, poem: fallbackPoem, meaning };
}

/** Picks a ghazal number from 1–495, never repeating `exclude` when another choice exists. */
export function pickGhazalNumber(exclude?: number, random: () => number = Math.random): number {
  const count = HAFEZ_GHAZAL_COUNT;
  if (!exclude || exclude < 1 || exclude > count) {
    return 1 + Math.floor(random() * count);
  }
  const offset = 1 + Math.floor(random() * (count - 1));
  return ((exclude - 1 + offset) % count) + 1;
}

async function readJson(url: string, signal?: AbortSignal): Promise<unknown> {
  const res = await fetch(url, {
    signal,
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`hafez source ${res.status}`);
  return res.json() as Promise<unknown>;
}

async function fetchGhazalJson(number: number, signal?: AbortSignal): Promise<unknown> {
  const poemId = poemIdForGhazal(number);
  try {
    return await readJson(`${GANJOOR_POEM_URL}/${poemId}`, signal);
  } catch {
    return readJson(`${GANJOOR_DATA_URL}/sh${number}.json`, signal);
  }
}

/** Draws one ghazal from the full Divan of Hafez. */
export async function drawHafezFortune(
  excludeNumber?: number,
  signal?: AbortSignal,
): Promise<HafezFortuneReading> {
  const number = pickGhazalNumber(excludeNumber);
  const parsed = parseHafezPoem(await fetchGhazalJson(number, signal));
  if (!parsed) throw new Error('hafez poem missing');
  return parsed;
}
