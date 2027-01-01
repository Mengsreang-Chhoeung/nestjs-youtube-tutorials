import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { ArticlesService, type Article } from './articles.service.js';
import { CreateArticleDto } from './create-article.dto.js';
import { CursorQueryDto, OffsetQueryDto } from './page-query.dto.js';

@Controller('articles')
export class ArticlesController {
  constructor(private readonly articles: ArticlesService) {}

  @Get('offset')
  byOffset(@Query() query: OffsetQueryDto) {
    return this.articles.findByOffset(query.page, query.limit);
  }

  @Get('cursor')
  byCursor(@Query() query: CursorQueryDto) {
    return this.articles.findByCursor(query.limit, query.cursor);
  }

  @Post()
  publish(@Body() body: CreateArticleDto): Article {
    return this.articles.publish(body.title);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.articles.remove(id);
  }
}
