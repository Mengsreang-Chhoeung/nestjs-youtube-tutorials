// Expected failures, described without any HTTP.
export abstract class AppError extends Error {
  abstract readonly code: string;
}

export class BookmarkNotFound extends AppError {
  readonly code = 'BOOKMARK_NOT_FOUND';
  constructor() {
    super('Bookmark not found');
  }
}

export class DuplicateBookmark extends AppError {
  readonly code = 'DUPLICATE_BOOKMARK';
  constructor() {
    super('This address is already saved');
  }
}
