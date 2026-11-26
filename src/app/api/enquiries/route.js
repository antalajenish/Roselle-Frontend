import { fail, mockLatency, ok, readJson } from '@/lib/server';
import { hasErrors, validateEnquiry } from '@/lib/validation';

const enquiries = [];

// POST /api/enquiries
// { fullName, email, company, website?, partnershipTypes[], budget?, message, consent }
export async function POST(request) {
  const body = await readJson(request);
  if (!body) return fail(400, 'Invalid JSON body.');

  await mockLatency(700, 1300);

  const errors = validateEnquiry(body);
  if (hasErrors(errors)) return fail(422, 'Please fix the highlighted fields.', errors);

  if (String(body.email).toLowerCase().startsWith('fail@')) {
    return fail(503, 'We could not send your enquiry. Please try again in a moment.');
  }

  const enquiry = {
    id: `enq_${Date.now().toString(36)}`,
    ...body,
    createdAt: new Date().toISOString(),
  };
  enquiries.push(enquiry);
  return ok({ id: enquiry.id, createdAt: enquiry.createdAt }, { status: 201 });
}
