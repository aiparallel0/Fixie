import {
  Controller,
  Post,
  Headers,
  RawBodyRequest,
  Req,
  HttpCode,
  HttpStatus,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Request } from 'express';
import { PaymentsService } from './payments.service';

/**
 * PaymentsController exposes the Stripe webhook endpoint.
 *
 * IMPORTANT: This route must receive the **raw** (unparsed) request body so
 * that Stripe's signature verification can work correctly.  The raw body is
 * enabled in main.ts via `app.use(express.raw({ ... }))` on this path.
 *
 * Stripe dashboard webhook URL:
 *   https://www.portearchive.com/api/v1/payments/webhook
 */
@ApiTags('payments')
@Controller('payments')
export class PaymentsController {
  private readonly logger = new Logger(PaymentsController.name);

  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Stripe webhook receiver' })
  @ApiResponse({ status: 200, description: 'Event acknowledged' })
  @ApiResponse({ status: 400, description: 'Invalid signature' })
  async handleWebhook(
    @Headers('stripe-signature') signature: string,
    @Req() req: RawBodyRequest<Request>,
  ): Promise<{ received: boolean }> {
    if (!signature) {
      throw new BadRequestException('Missing stripe-signature header');
    }

    const rawBody = req.rawBody;
    if (!rawBody) {
      throw new BadRequestException(
        'Raw body not available — ensure rawBody middleware is configured',
      );
    }

    let event: ReturnType<typeof this.paymentsService.constructEvent>;
    try {
      event = this.paymentsService.constructEvent(rawBody, signature);
    } catch (err: any) {
      this.logger.warn(`Stripe webhook signature verification failed: ${err.message}`);
      throw new BadRequestException(`Webhook signature verification failed: ${err.message}`);
    }

    await this.paymentsService.handleEvent(event);
    return { received: true };
  }
}
