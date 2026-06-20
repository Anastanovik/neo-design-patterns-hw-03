// TODO: Implement the PaypalFactory class
import { PaymentProviderFactory } from "../../core/PaymentProviderFactory";
import { PaymentProvider } from "../../core/PaymentProvider";
import { PaypalPaymentProvider } from "./PaypalPaymentProvider";

export class PaypalFactory implements PaymentProviderFactory {
  createPaymentProvider(): PaymentProvider {
    const provider = new PaypalPaymentProvider();
    return provider;
  }
}