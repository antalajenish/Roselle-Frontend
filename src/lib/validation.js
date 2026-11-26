// Shared validation used by both client forms and API route handlers.
import interests from '@/data/interests.json';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i;

export const BUDGET_OPTIONS = [
  { value: 'under-5k', label: 'Under $5k' },
  { value: '5k-15k', label: '$5k – $15k' },
  { value: '15k-50k', label: '$15k – $50k' },
  { value: '50k-plus', label: '$50k+' },
  { value: 'not-sure', label: 'Not sure yet' },
];

export const PARTNERSHIP_TYPES = interests.map((i) => ({ value: i.id, label: i.title }));

const typeIds = new Set(PARTNERSHIP_TYPES.map((t) => t.value));
const budgetIds = new Set(BUDGET_OPTIONS.map((b) => b.value));

export function validateEmail(email) {
  const value = String(email ?? '').trim();
  if (!value) return 'Please enter your email.';
  if (value.length > 254 || !EMAIL_RE.test(value)) return 'Please enter a valid email address.';
  return null;
}

export function validateSubscribe(data) {
  const errors = {};
  const emailError = validateEmail(data?.email);
  if (emailError) errors.email = emailError;
  return errors;
}

export function validateEnquiry(data = {}) {
  const errors = {};
  const name = String(data.fullName ?? '').trim();
  const company = String(data.company ?? '').trim();
  const website = String(data.website ?? '').trim();
  const message = String(data.message ?? '').trim();
  const types = Array.isArray(data.partnershipTypes) ? data.partnershipTypes : [];

  if (name.length < 2) errors.fullName = 'Please enter your full name.';
  else if (name.length > 80) errors.fullName = 'Name is too long.';

  const emailError = validateEmail(data.email);
  if (emailError) errors.email = emailError;

  if (company.length < 2) errors.company = 'Please enter your company or creator name.';

  if (website && !URL_RE.test(website)) errors.website = 'Please enter a valid URL.';

  if (types.length === 0) errors.partnershipTypes = 'Select at least one partnership type.';
  else if (types.some((t) => !typeIds.has(t))) errors.partnershipTypes = 'Unknown partnership type.';

  if (data.budget && !budgetIds.has(data.budget)) errors.budget = 'Please choose a budget range.';

  if (message.length < 20) errors.message = 'Tell us a little more (at least 20 characters).';
  else if (message.length > 2000) errors.message = 'Please keep it under 2000 characters.';

  if (data.consent !== true) errors.consent = 'Please agree to be contacted.';

  return errors;
}

export const hasErrors = (errors) => Object.keys(errors).length > 0;
