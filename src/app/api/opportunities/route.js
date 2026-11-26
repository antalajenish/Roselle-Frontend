import data from '@/data/opportunities.json';
import { fail, mockLatency, ok } from '@/lib/server';

export const dynamic = 'force-dynamic';

// GET /api/opportunities
// Optional ?simulate=empty|error lets you preview the empty and error UI states.
export async function GET(request) {
  await mockLatency();
  const simulate = request.nextUrl.searchParams.get('simulate');
  if (simulate === 'error') return fail(500, 'Could not load opportunities right now.');
  if (simulate === 'empty') return ok([]);
  return ok(data);
}
