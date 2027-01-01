import { Injectable } from '@nestjs/common';

export interface Book {
  id: string;
  title: string;
  available: boolean;
}

// Private to CatalogModule: it is not exported.
@Injectable()
export class BookRepository {
  private readonly books: Book[] = [
    { id: 'b1', title: 'Clean Code', available: true },
    { id: 'b2', title: 'Refactoring', available: true },
  ];

  findAll(): Book[] {
    return this.books;
  }

  findById(id: string): Book | undefined {
    return this.books.find((book) => book.id === id);
  }
}
