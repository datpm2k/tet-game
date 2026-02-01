import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { z } from 'zod';

@Catch()
export class GlobalExceptionFilter<T> implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: T, host: ArgumentsHost) {
    const { httpAdapter } = this.httpAdapterHost;
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();

    const httpStatus =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const errorDetails = {
      statusCode: httpStatus,
      timestamp: new Date().toISOString(),
      path: z
        .string()
        .catch('/unknown')
        .parse(httpAdapter.getRequestUrl(request)),
      method: z
        .string()
        .catch('UNKNOWN')
        .parse(httpAdapter.getRequestMethod(request)),
      stack: exception instanceof Error ? exception.stack : null,
      message: exception instanceof Error ? exception.message : exception,
    };

    this.logger.error(
      `${errorDetails.method} ${errorDetails.path}`,
      errorDetails.stack,
    );

    const responseBody = {
      success: false,
      statusCode: httpStatus,
      errorCode: 'INTERNAL_ERROR',
      message: this.getFriendlyMessage(exception),
      timestamp: new Date().toISOString(),
    };

    httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus);
  }

  private getFriendlyMessage(exception: unknown): string {
    if (exception instanceof HttpException) {
      const response = exception.getResponse();

      if (typeof response === 'object' && response !== null) {
        const resObj = response as Record<string, unknown>;

        if (typeof resObj.message === 'string') {
          return resObj.message;
        }

        if (Array.isArray(resObj.message)) {
          return resObj.message[0] as string;
        }
      }

      return typeof response === 'string' ? response : 'Lỗi không xác định';
    }

    return 'Hệ thống đang bận, vui lòng thử lại sau.';
  }
}
