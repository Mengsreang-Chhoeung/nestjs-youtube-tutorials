import { Injectable, NotFoundException } from '@nestjs/common';
import { decodeCursor, encodeCursor } from './cursor.js';

export type Article = { id: number; title: string };

@Injectable()
export class ArticlesService {
  // Newest first. A new article always gets a higher ID.
  private articles: Article[] = Array.from({ length: 10 }, (_, index) => ({
    id: 10 - index,
    title: `Article ${10 - index}`,
  }));
  private lastId = 10;

  // Like SQL: ORDER BY id DESC LIMIT limit OFFSET skip
  findByOffset(page: number, limit: number) {
    const skip = (page - 1) * limit;
    return {
      items: this.articles.slice(skip, skip + limit),
      page,
      total: this.articles.length,
      totalPages: Math.ceil(this.articles.length / limit),
    };
  }

  // Like SQL: WHERE id < after ORDER BY id DESC LIMIT limit + 1
  findByCursor(limit: number, cursor?: string) {
    const after = cursor ? decodeCursor(cursor) : Infinity;
    const found = this.articles.filter((article) => article.id < after).slice(0, limit + 1);
    const items = found.slice(0, limit);
    const last = items.at(-1);

    // The one extra article only tells us that there is a next page.
    const nextCursor = found.length > limit && last ? encodeCursor(last.id) : null;
    return { items, nextCursor };
  }

  publish(title: string): Article {
    const article = { id: ++this.lastId, title };
    this.articles.unshift(article);
    return article;
  }

  remove(id: number): void {
    const before = this.articles.length;
    this.articles = this.articles.filter((article) => article.id !== id);
    if (this.articles.length === before) throw new NotFoundException('Article not found');
  }
}
