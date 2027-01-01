// Step 2: other code uses only the catalog's public API.
import { borrowBook } from './catalog/index.ts';

console.log('First borrow:', borrowBook('b1'));
console.log('Second borrow:', borrowBook('b1'));
