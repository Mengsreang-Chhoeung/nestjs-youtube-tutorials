import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { NotesService, type Note } from './notes.service.js';
import { UserGuard } from './user.guard.js';

@Controller('notes')
@UseGuards(UserGuard)
export class NotesController {
  constructor(private readonly notes: NotesService) {}

  @Get()
  list(@Headers('x-user-id') userId: string): Note[] {
    return this.notes.list(userId);
  }

  @Get(':id')
  find(@Param('id', ParseIntPipe) id: number): Note {
    return this.notes.find(id);
  }

  @Post()
  create(@Headers('x-user-id') userId: string, @Body() input: { title?: string; body?: string }): Note {
    if (!input.title || input.title.length > 50) {
      throw new BadRequestException('Title must have 1 to 50 characters');
    }
    return this.notes.create(userId, input.title, input.body ?? '');
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() changes: Partial<Note>): Note {
    return this.notes.update(id, changes);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.notes.remove(id);
  }
}
