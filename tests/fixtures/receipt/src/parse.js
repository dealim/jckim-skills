// Order CSV with a header row: qty,sku
export function parseOrder(text) {
  return text
    .trim()
    .split('\n')
    .slice(1)
    .map((line) => {
      const [qty, sku] = line.split(',');
      return { qty: Number(qty), sku };
    });
}
