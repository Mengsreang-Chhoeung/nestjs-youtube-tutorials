import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { BookmarksService, type Bookmark } from './bookmarks.service.js';
import { CreateBookmarkDto } from './create-bookmark.dto.js';

@Controller('bookmarks')
export class BookmarksController {
  constructor(private readonly bookmarks: BookmarksService) {}

  // Declared before ':id', or "export" would be read as an id.
  @Get('export')
  export(): never {
    return this.bookmarks.export();
  }

  @Get(':id')
  find(@Param('id', ParseIntPipe) id: number): Bookmark {
    return this.bookmarks.find(id);
  }

  @Post()
  create(@Body() body: CreateBookmarkDto): Bookmark {
    return this.bookmarks.create(body.url, body.title);
  }
}
