/**
 * Merges three sorted integer arrays into one ascending array.
 *
 * No sort function is used: each array is already sorted, so the smallest
 * remaining number is always at the front of one of them. Time is O(n), where
 * n is the total number of items. The inputs are not changed.
 *
 * @param collection_1 sorted from max to min
 * @param collection_2 sorted from min to max
 * @param collection_3 sorted from min to max
 */
export function merge(
  collection_1: readonly number[],
  collection_2: readonly number[],
  collection_3: readonly number[],
): number[] {
  const result: number[] = [];

  // collection_1 is descending, so read it backwards to get ascending order.
  let i = collection_1.length - 1;
  let j = 0;
  let k = 0;

  while (i >= 0 || j < collection_2.length || k < collection_3.length) {
    // A finished array counts as Infinity, so it is never picked again.
    const a = collection_1[i] ?? Infinity;
    const b = collection_2[j] ?? Infinity;
    const c = collection_3[k] ?? Infinity;

    if (a <= b && a <= c) {
      result.push(a);
      i--;
    } else if (b <= c) {
      result.push(b);
      j++;
    } else {
      result.push(c);
      k++;
    }
  }

  return result;
}
