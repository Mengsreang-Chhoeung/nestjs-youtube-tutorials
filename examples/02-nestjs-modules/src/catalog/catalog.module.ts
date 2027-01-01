import { Module } from '@nestjs/common';
import { BookRepository } from './book.repository.js';
import { CatalogController } from './catalog.controller.js';
import { CatalogService } from './catalog.service.js';

@Module({
  controllers: [CatalogController],
  providers: [BookRepository, CatalogService],
  exports: [CatalogService], // BookRepository stays private
})
export class CatalogModule {}
