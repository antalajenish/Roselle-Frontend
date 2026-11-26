// Helpers for the mock API route handlers.
import { NextResponse } from 'next/server';

export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Simulates network latency so loading states are visible. */
export async function mockLatency(min = 350, max = 900) {
  await delay(min + Math.random() * (max - min));
}

export function ok(data, init = {}) {
  return NextResponse.json({ success: true, data }, { status: 200, ...init });
}

export function fail(status, message, errors) {
  return NextResponse.json({ success: false, message, ...(errors ? { errors } : {}) }, { status });
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
