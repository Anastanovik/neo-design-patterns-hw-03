// TODO: Implement the ApplePaymentProvider class
import { PaymentProvider } from "../../core/PaymentProvider";

export class ApplePaymentProvider implements PaymentProvider {
  authorize(amount: number): string {
    const transactionId = `apple_${Math.random().toString(36).substring(2, 8)}`;

    console.log(`[ApplePay] Authorizing $${amount}`);

    return transactionId;
  }

  capture(transactionId: string): void {
    console.log(`[ApplePay] Capturing transaction ${transactionId}`);
  }

  refund(transactionId: string): void {
    console.log(`[ApplePay] Refunding transaction ${transactionId}`);
  }
}