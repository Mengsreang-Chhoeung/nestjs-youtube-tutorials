import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { CreateRegistrationDto } from './create-registration.dto.js';
import { RegistrationsService, type Registration } from './registrations.service.js';

@Controller('registrations')
export class RegistrationsController {
  constructor(private readonly registrations: RegistrationsService) {}

  @Post()
  create(@Body() body: CreateRegistrationDto): Registration {
    return this.registrations.create(body);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Registration {
    return this.registrations.find(id);
  }
}
