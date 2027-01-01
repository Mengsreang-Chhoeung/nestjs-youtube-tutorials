import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateRegistrationDto } from './create-registration.dto.js';

export type Registration = CreateRegistrationDto & { id: number };

@Injectable()
export class RegistrationsService {
  private readonly registrations: Registration[] = [];

  create(input: CreateRegistrationDto): Registration {
    // The service trusts its input: the pipe has already checked it.
    const { name, email, age } = input;
    const registration = { id: this.registrations.length + 1, name, email, age };
    this.registrations.push(registration);
    return registration;
  }

  find(id: number): Registration {
    const registration = this.registrations.find((item) => item.id === id);
    if (!registration) throw new NotFoundException('Registration not found');
    return registration;
  }
}
