import { drawHafezFortune, HAFEZ_GHAZAL_COUNT } from '@/features/home/lib/hafez';

function excludeNumber(request: Request): number | undefined {
  const raw = new URL(request.url).searchParams.get('exclude');
  if (!raw) return undefined;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > HAFEZ_GHAZAL_COUNT) return undefined;
  return value;
}

/** Draws one random ghazal from all 495 poems of Hafez. */
export async function GET(request: Request) {
  try {
    const fortune = await drawHafezFortune(excludeNumber(request), request.signal);
    return Response.json(fortune);
  } catch {
    return Response.json({ error: 'fortune unavailable' }, { status: 502 });
  }
}
