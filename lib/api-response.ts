import { NextResponse } from 'next/server';

type JsonBody = Record<string, unknown>;

export function jsonOk(data?: JsonBody, status = 200) {
  return NextResponse.json({ ok: true, ...data }, { status });
}

export function jsonError(
  error: string,
  status: number,
  extra?: JsonBody
) {
  return NextResponse.json({ ok: false, error, ...extra }, { status });
}

/** Map common Postgres / PostgREST codes to safe client messages */
export function mapDbError(code?: string, fallback = 'Database error'): string {
  switch (code) {
    case '23505':
      return 'Duplicate entry';
    case '23503':
      return 'Related record not found';
    case '42501':
      return 'Permission denied';
    case 'PGRST116':
      return 'Not found';
    default:
      return fallback;
  }
}
