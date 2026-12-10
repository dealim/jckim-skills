// Cart total in cents.
// items: [{ name, price, qty }], price in cents per unit.
// percentOff: coupon discount, 0-100.
export function cartTotal(items, percentOff = 0) {
	const subtotal = items.reduce((sum, item) => sum + item.price, 0);
	const discount = Math.round((subtotal * percentOff) / 100);
	return subtotal - discount;
}
