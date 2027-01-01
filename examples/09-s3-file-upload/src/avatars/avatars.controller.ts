import {
  BadRequestException,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AvatarsService } from './avatars.service.js';

const MAX_BYTES = 1024 * 1024; // 1 MB

@Controller('users/:userId/avatar')
export class AvatarsController {
  constructor(private readonly avatars: AvatarsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: MAX_BYTES } }))
  upload(
    @Param('userId', ParseIntPipe) userId: number,
    @UploadedFile() file: { buffer: Buffer } | undefined,
  ) {
    if (!file) throw new BadRequestException('Send a file in the "file" field');
    return this.avatars.upload(userId, file.buffer);
  }

  @Get()
  find(@Param('userId', ParseIntPipe) userId: number) {
    return this.avatars.find(userId);
  }
}
