import { Controller, Get } from '@nestjs/common';
import type { Book } from './book.repository.js';
import { CatalogService } from './catalog.service.js';

@Controller('books')
export class CatalogController {
  constructor(private readonly catalog: CatalogService) {}

  @Get()
  list(): Book[] {
    return this.catalog.list();
  }
}
