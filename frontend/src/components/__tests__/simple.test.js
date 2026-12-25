import { describe, it, expect } from 'vitest';

describe('Basic operations', () => {
  it('adds numbers', () => {
    expect(2 + 2).toBe(4);
  });

  it('checks string contents', () => {
    expect('Hello World').toContain('World');
  });

  it('checks array contents', () => {
    const numbers = [1, 2, 3, 4, 5];
    expect(numbers).toHaveLength(5);
    expect(numbers).toContain(3);
  });
});
