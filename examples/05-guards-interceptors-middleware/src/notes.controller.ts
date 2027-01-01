import { Controller, Get } from '@nestjs/common';
import { Public } from './common/public.decorator.js';

@Controller()
export class NotesController {
  @Public()
  @Get('health')
  health(): string {
    return 'ok';
  }

  @Get('notes')
  list(): string[] {
    console.log('[handler] list notes');
    return ['Read chapter 1', 'Practice TypeScript'];
  }
}
