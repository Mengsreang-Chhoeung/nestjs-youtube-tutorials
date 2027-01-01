import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class RoomIdPipe implements PipeTransform<string, number> {
  transform(value: string): number {
    console.log(`[4 pipe] check and convert "${value}"`);
    const id = Number(value);
    if (!Number.isInteger(id)) {
      throw new BadRequestException('Room id must be a number');
    }
    return id;
  }
}
