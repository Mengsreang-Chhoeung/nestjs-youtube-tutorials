import { Injectable, Module } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { describe, expect, it } from 'vitest';
import { BookRepository } from '../catalog/book.repository.js';
import { CatalogModule } from '../catalog/catalog.module.js';
import { CatalogService } from '../catalog/catalog.service.js';
import { LendingModule } from './lending.module.js';
import { LendingService } from './lending.service.js';

async function createLending() {
  const moduleRef = await Test.createTestingModule({ imports: [LendingModule] }).compile();
  return {
    lending: moduleRef.get(LendingService),
    catalog: moduleRef.get(CatalogService, { strict: false }),
  };
}

describe('module boundaries', () => {
  it('lends a book, and the catalog sees the change', async () => {
    const { lending, catalog } = await createLending();

    expect(lending.borrow('m1', 'b1')).toBe('Dara borrowed Clean Code');
    expect(catalog.list()[0]?.available).toBe(false);
    expect(() => lending.borrow('m1', 'b1')).toThrow('Book is not available');
  });

  it('rejects an inactive member and leaves the book available', async () => {
    const { lending, catalog } = await createLending();

    expect(() => lending.borrow('m2', 'b1')).toThrow('Member is not active');
    expect(catalog.list()[0]?.available).toBe(true);
  });

  it('does not let another module inject the private BookRepository', async () => {
    @Injectable()
    class Intruder {
      constructor(readonly books: BookRepository) {}
    }

    @Module({ imports: [CatalogModule], providers: [Intruder] })
    class IntruderModule {}

    await expect(Test.createTestingModule({ imports: [IntruderModule] }).compile()).rejects.toThrow(
      "can't resolve dependencies",
    );
  });
});
