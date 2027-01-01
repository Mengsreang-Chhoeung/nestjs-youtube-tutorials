import { ArgumentsHost, Catch, HttpException } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

@Catch(HttpException)
export class HttpErrorFilter extends BaseExceptionFilter {
  override catch(exception: HttpException, host: ArgumentsHost): void {
    console.log(`[filter] ${exception.getStatus()} ${exception.message}`);
    super.catch(exception, host); // send the usual NestJS error response
  }
}
