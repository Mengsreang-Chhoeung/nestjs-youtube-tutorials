import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { detectImage } from './detect-image.js';
import { StorageService } from './storage.service.js';

@Injectable()
export class AvatarsService {
  // Stands in for a database column: user ID -> object key.
  private readonly keys = new Map<number, string>();

  constructor(private readonly storage: StorageService) {}

  async upload(userId: number, file: Buffer) {
    const image = detectImage(file);
    if (!image) throw new BadRequestException('Only PNG or JPEG images are allowed');

    // The server chooses the name. The client's file name is never used.
    const key = `users/${userId}/${randomUUID()}.${image.extension}`;
    await this.storage.save(key, file, image.contentType);
    this.keys.set(userId, key);
    return { key };
  }

  async find(userId: number) {
    const key = this.keys.get(userId);
    if (!key) throw new NotFoundException('No avatar yet');
    return { url: await this.storage.temporaryUrl(key) };
  }
}
