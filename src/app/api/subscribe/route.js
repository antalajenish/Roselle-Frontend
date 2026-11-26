import { fail, mockLatency, ok, readJson } from '@/lib/server';
import { hasErrors, validateSubscribe } from '@/lib/validation';

// In-memory store, reset on server restart. No database required for the mock API.
const subscribers = new Set();

// POST /api/subscribe  { email }
export async function POST(request) {
  const body = await readJson(request);
  if (!body) return fail(400, 'Invalid JSON body.');

  await mockLatency(500, 1000);

  const errors = validateSubscribe(body);
  if (hasErrors(errors)) return fail(422, 'Please check the highlighted field.', errors);

  const email = body.email.trim().toLowerCase();
  if (email.startsWith('fail@')) return fail(503, 'Our mail service is unavailable. Please try again later.');
  if (subscribers.has(email)) return fail(409, 'This email is already subscribed.', { email: 'Already subscribed.' });

  subscribers.add(email);
  return ok({ email, subscribedAt: new Date().toISOString() }, { status: 201 });
}
