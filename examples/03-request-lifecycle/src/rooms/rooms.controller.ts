import { Controller, Get, Param, UseFilters, UseGuards, UseInterceptors } from '@nestjs/common';
import { HttpErrorFilter } from '../lifecycle/http-error.filter.js';
import { RoomIdPipe } from '../lifecycle/room-id.pipe.js';
import { StudentGuard } from '../lifecycle/student.guard.js';
import { TraceInterceptor } from '../lifecycle/trace.interceptor.js';
import { RoomsService, type Room } from './rooms.service.js';

@Controller('rooms')
@UseGuards(StudentGuard)
@UseInterceptors(TraceInterceptor)
@UseFilters(HttpErrorFilter)
export class RoomsController {
  constructor(private readonly rooms: RoomsService) {}

  @Get(':id')
  findOne(@Param('id', RoomIdPipe) id: number): Room {
    console.log('[5 controller] call the service');
    return this.rooms.find(id);
  }
}
