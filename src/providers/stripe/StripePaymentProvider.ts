// TODO: Implement the StripePaymentProvider class
import { PaymentProvider } from "../../core/PaymentProvider";

export class StripePaymentProvider implements PaymentProvider {
  authorize(amount: number): string {
    const transactionId = `st_${Math.random().toString(36).substring(2, 8)}`;

    console.log(`[Stripe] Authorizing $${amount}`);

    return transactionId;
  }

  capture(transactionId: string): void {
    console.log(`[Stripe] Capturing transaction ${transactionId}`);
  }

  refund(transactionId: string): void {
    console.log(`[Stripe] Refunding transaction ${transactionId}`);
  }
}