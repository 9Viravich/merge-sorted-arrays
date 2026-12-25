import { describe, expect, it } from 'vitest';
import { merge } from './merge.js';

describe('merge', () => {
  it.each([
    {
      name: 'interleaved values',
      input: [[9, 6, 3, 1], [0, 2, 4, 8], [0, 5, 7, 10]],
      expected: [0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    },
    {
      name: 'ranges that do not overlap',
      input: [[9, 8, 7], [0, 1, 2], [4, 5, 6]],
      expected: [0, 1, 2, 4, 5, 6, 7, 8, 9],
    },
    {
      name: 'different lengths',
      input: [[5], [0, 1, 2, 3, 4, 6], [0, 7]],
      expected: [0, 0, 1, 2, 3, 4, 5, 6, 7],
    },
    {
      name: 'duplicates inside and across arrays',
      input: [[3, 3, 1], [1, 3], [1, 1, 3]],
      expected: [1, 1, 1, 1, 3, 3, 3, 3],
    },
    {
      name: 'negative numbers in collection_1',
      input: [[2, 0, -5], [0, 1], [0, 3]],
      expected: [-5, 0, 0, 0, 1, 2, 3],
    },
    { name: 'all empty', input: [[], [], []], expected: [] },
    { name: 'only collection_1', input: [[3, 2, 1], [], []], expected: [1, 2, 3] },
    { name: 'only collection_2', input: [[], [0, 1, 2], []], expected: [0, 1, 2] },
    { name: 'only collection_3', input: [[], [], [0, 1, 2]], expected: [0, 1, 2] },
  ])('merges $name', ({ input, expected }) => {
    const [collection_1 = [], collection_2 = [], collection_3 = []] = input;
    expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
  });

  it('does not change the inputs', () => {
    const inputs = [[3, 1], [0, 2], [0, 4]] as const;
    const before = structuredClone(inputs);

    merge(...inputs);

    expect(inputs).toEqual(before);
  });

  it('merges large arrays: ascending, with every item kept', () => {
    const size = 100_000;
    // Each number 0 .. 3 * size - 1 appears exactly once across the arrays.
    const collection_1 = Array.from({ length: size }, (_, n) => 3 * (size - 1 - n));
    const collection_2 = Array.from({ length: size }, (_, n) => 3 * n + 1);
    const collection_3 = Array.from({ length: size }, (_, n) => 3 * n + 2);

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toHaveLength(3 * size);
    expect(result.every((value, index) => value === index)).toBe(true);
  });
});
