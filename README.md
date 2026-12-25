# Merge Sorted Arrays

A TypeScript function that merges three sorted integer arrays into one
ascending array, without using any sort function.

```ts
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

| Input          | Already sorted |
| -------------- | -------------- |
| `collection_1` | max to min     |
| `collection_2` | min to max     |
| `collection_3` | min to max     |

## Setup

Requires Node.js 22.12 or newer.

```bash
npm install
```

## Run the code

```bash
npm start
```

This compiles the project and runs the example in `src/main.ts`:

```text
collection_1: [ 9, 6, 3, 1 ]
collection_2: [ 0, 2, 4, 8 ]
collection_3: [ 0, 5, 7, 10 ]
merged: 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
```

## Run the unit tests

```bash
npm test
```

## How it works

Every array is already sorted, so the smallest remaining number is always at
the front of one of them.

1. Point at the smallest item of each array. `collection_1` is descending, so
   its pointer starts at the end and moves backwards.
2. Compare the three items, add the smallest to the result, and move that
   pointer.
3. Repeat until all three arrays are used up.

With `n` items in total, this takes O(n) time, compared with O(n log n) for
joining the arrays and sorting them. The result uses O(n) space and the inputs
are not changed.
