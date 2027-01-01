import { Injectable } from '@nestjs/common';
import { BookmarkNotFound, DuplicateBookmark } from './bookmark.errors.js';

export type Bookmark = { id: number; url: string; title: string };

@Injectable()
export class BookmarksService {
  private readonly bookmarks: Bookmark[] = [{ id: 1, url: 'https://nestjs.com', title: 'NestJS' }];

  find(id: number): Bookmark {
    const bookmark = this.bookmarks.find((item) => item.id === id);
    if (!bookmark) throw new BookmarkNotFound();
    return bookmark;
  }

  create(url: string, title: string): Bookmark {
    if (this.bookmarks.some((item) => item.url === url)) throw new DuplicateBookmark();
    const bookmark = { id: this.bookmarks.length + 1, url, title };
    this.bookmarks.push(bookmark);
    return bookmark;
  }

  // A pretend bug: something breaks that we did not plan for.
  export(): never {
    throw new Error('connect ECONNREFUSED files.internal:9000');
  }
}
