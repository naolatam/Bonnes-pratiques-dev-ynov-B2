import { ExpressShipping, PickupShipping,StandardShipping } from './shippingMethod'
const amountInput = document.querySelector('#order-amount');
const shippingSelect = document.querySelector('#shipping-type');
const calcButton = document.querySelector('#calc-btn');
const resultEl = document.querySelector('#result');

function formatPrice(value) {
  return value.toFixed(2).replace('.', ',') + ' €';
}
// Fully OCP compliant implementation
// New shipping methods can be added without modifying existing code
// No need to follow same logic with threshold for calculation
// New method can be implemented in its own class
// adhering to the ShippingMethod interface
const SHIPPING_TYPES = {
  STANDARD: new StandardShipping(),
  EXPRESS: new ExpressShipping(),
  PICKUP: new PickupShipping(),
};

function calculateShippingCost(type, orderAmount) {
  const shippingMethod = getShippingConfig(type);
  
  if (shippingMethod) {
    return shippingMethod.calculate(orderAmount);
  }
  throw new Error('Type de livraison inconnu');
}

function getShippingConfig(type) {
  return SHIPPING_TYPES[type] || null;
}

calcButton.addEventListener('click', () => {
  const type = shippingSelect.value;
  const amount = Number(amountInput.value) || 0;

  const shippingCost = calculateShippingCost(type, amount);
  resultEl.textContent =
    'Frais de livraison : ' + formatPrice(shippingCost);
});
