import { StripeFactory } from "./providers/stripe/StripeFactory";
import { PaypalFactory } from "./providers/paypal/PaypalFactory";
import { AppleFactory } from "./providers/apple/AppleFactory";
import { PaymentContext } from "./app/PaymentContext";
import { PaymentProviderFactory } from "./core/PaymentProviderFactory";

const provider = (process.argv[2] || "stripe").toLowerCase();

function createFactory(name: string): PaymentProviderFactory {
  switch (name) {
    case "stripe":
      return new StripeFactory();

    case "paypal":
      return new PaypalFactory();

    case "apple":
      return new AppleFactory();

    default:
      console.warn(`Unknown provider: ${name}. Using Stripe as default.`);
      return new StripeFactory();
  }
}

const factory = createFactory(provider);

const context = new PaymentContext(factory);
context.processPayment(100);