import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';

/**
 * PaymentsService wraps the Stripe SDK.
 *
 * Current supported webhook events:
 *   - payment_intent.succeeded  (holder event — extend as payment flows are wired up)
 *
 * Webhook endpoint registered in Stripe dashboard:
 *   https://www.portearchive.com/api/v1/payments/webhook
 */
@Injectable()
export class PaymentsService {
  private readonly stripe: Stripe;
  private readonly logger = new Logger(PaymentsService.name);

  constructor(private readonly config: ConfigService) {
    const secretKey = this.config.get<string>('STRIPE_SECRET_KEY', '');
    this.stripe = new Stripe(secretKey, { apiVersion: '2023-10-16' });
  }

  /**
   * Verify the Stripe webhook signature and return the parsed event.
   * Throws if the signature is invalid.
   */
  constructEvent(rawBody: Buffer, signature: string): Stripe.Event {
    const webhookSecret = this.config.get<string>('STRIPE_WEBHOOK_SECRET', '');
    return this.stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  }

  /**
   * Route a verified Stripe event to the appropriate handler.
   * Only payment_intent.succeeded is handled right now; all other events
   * are acknowledged (HTTP 200) and logged for future implementation.
   */
  async handleEvent(event: Stripe.Event): Promise<void> {
    switch (event.type) {
      case 'payment_intent.succeeded':
        await this.onPaymentIntentSucceeded(event.data.object as Stripe.PaymentIntent);
        break;

      default:
        this.logger.debug(`Unhandled Stripe event type: ${event.type}`);
    }
  }

  // ─── Private event handlers ────────────────────────────────────────────────

  private async onPaymentIntentSucceeded(intent: Stripe.PaymentIntent): Promise<void> {
    this.logger.log(
      `payment_intent.succeeded — id=${intent.id} amount=${intent.amount} currency=${intent.currency}`,
    );
    /**
     * TODO: wire up repair-request payment confirmation
     *   1. Retrieve repairRequestId from intent.metadata.repairRequestId
     *   2. Mark RepairRequest as paid / advance status
     *   3. Send confirmation notification to customer
     */
  }
}
