import data from '@/data/partners.json';
import { fail, mockLatency, ok } from '@/lib/server';

export const dynamic = 'force-dynamic';

// GET /api/partners
// Optional ?simulate=empty|error lets you preview the empty and error UI states.
export async function GET(request) {
  await mockLatency();
  const simulate = request.nextUrl.searchParams.get('simulate');
  if (simulate === 'error') return fail(500, 'Could not load partners right now.');
  if (simulate === 'empty') return ok([]);
  return ok(data);
}
