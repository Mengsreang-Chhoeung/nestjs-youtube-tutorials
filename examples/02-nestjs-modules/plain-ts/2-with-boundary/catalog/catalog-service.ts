import { books } from './book-store.ts';

// The rule lives in one place, next to the data it protects.
export function borrowBook(bookId: string): boolean {
  const book = books.find((item) => item.id === bookId);
  if (!book || !book.available) {
    return false;
  }
  book.available = false;
  return true;
}
