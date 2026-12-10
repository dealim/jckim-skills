import { catalog } from './catalog.js';
import { formatPrice } from './format.js';

export function renderReceipt(order) {
  let total = 0;
  const lines = order.map((item) => {
    const product = catalog[item.sku];
    const cents = product.cents * item.qty;
    total += cents;
    return `${product.name} x${item.qty} ${formatPrice(cents)}`;
  });
  return [...lines, `Total ${formatPrice(total)}`].join('\n');
}
