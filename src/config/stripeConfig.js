import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(
  'pk_test_51TojggLBGeCqWrBZW7aqzeUchHkqLNOLPjsMkKfunWgOLwY0EI1rUcIhNcY85DyasVIrSBmTXBS2cfukWTgy6AYJ00QoFvhNw8',
);

export default stripePromise;
