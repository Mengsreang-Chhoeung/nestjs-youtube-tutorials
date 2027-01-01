import { Injectable } from '@nestjs/common';
import { BookRepository, type Book } from './book.repository.js';

// The public API of CatalogModule.
@Injectable()
export class CatalogService {
  constructor(private readonly books: BookRepository) {}

  list(): Book[] {
    // Return copies, so callers cannot change the catalog's data.
    return this.books.findAll().map((book) => ({ ...book }));
  }

  borrow(bookId: string): Book | undefined {
    const book = this.books.findById(bookId);
    if (!book || !book.available) {
      return undefined;
    }
    book.available = false;
    return { ...book };
  }
}
