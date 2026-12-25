import { merge } from './merge.js';

const collection_1 = [9, 6, 3, 1]; // max to min
const collection_2 = [0, 2, 4, 8]; // min to max
const collection_3 = [0, 5, 7, 10]; // min to max

console.log('collection_1:', collection_1);
console.log('collection_2:', collection_2);
console.log('collection_3:', collection_3);
console.log('merged:', merge(collection_1, collection_2, collection_3).join(', '));
