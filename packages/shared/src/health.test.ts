import { describe, expect, it } from 'vitest';
import { healthResponseSchema } from './health.js';

describe('healthResponseSchema', () => {
  it('accepts a valid response', () => {
    const response = { status: 'ok', database: 'up', version: 'dev' };

    expect(healthResponseSchema.parse(response)).toEqual(response);
  });

  it('rejects an unknown status', () => {
    const result = healthResponseSchema.safeParse({
      status: 'broken',
      database: 'up',
      version: 'dev',
    });

    expect(result.success).toBe(false);
  });

  it('rejects a missing version', () => {
    const result = healthResponseSchema.safeParse({
      status: 'ok',
      database: 'up',
    });

    expect(result.success).toBe(false);
  });
});
