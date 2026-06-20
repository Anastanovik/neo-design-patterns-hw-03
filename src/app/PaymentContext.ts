import { PaymentProviderFactory } from "../core/PaymentProviderFactory";

export class PaymentContext {
  constructor(private factory: PaymentProviderFactory) {}

  processPayment(amount: number): void {
    const provider = this.factory.createPaymentProvider();

    console.log("Starting payment process...");

    const transactionId = provider.authorize(amount);

    provider.capture(transactionId);
    provider.refund(transactionId);

    console.log("Payment process finished.");
  }
}