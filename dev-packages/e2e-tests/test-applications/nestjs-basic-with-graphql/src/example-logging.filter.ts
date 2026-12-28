import { Catch, ExceptionFilter, Logger } from '@nestjs/common';

@Catch()
export class ExampleLoggingFilter implements ExceptionFilter {
  private readonly logger = new Logger(ExampleLoggingFilter.name);

  // Returns nothing, so Nest gives the exception to its default filter.
  catch(exception: unknown): void {
    this.logger.warn(`A resolver failed: ${String(exception)}`);
  }
}
