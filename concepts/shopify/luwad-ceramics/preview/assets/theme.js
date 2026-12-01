// Variant picker: when an option changes, find the matching variant, update the hidden id, price and button.
document.querySelectorAll('[data-product-section]').forEach((section) => {
  const data = section.querySelector('[data-product-json]');
  const form = section.querySelector('[data-product-form]');
  if (!data || !form) return;
  const product = JSON.parse(data.textContent);
  const money = (cents) => (window.Shopify && Shopify.formatMoney) ? Shopify.formatMoney(cents) : '₱' + (cents / 100).toLocaleString('en-PH', { minimumFractionDigits: 2 });
  form.addEventListener('change', () => {
    const chosen = product.options.map((name) => (form.querySelector(`input[name="${CSS.escape(name)}"]:checked`) || {}).value);
    const variant = product.variants.find((v) => v.options.every((o, i) => o === chosen[i]));
    if (!variant) return;
    form.querySelector('[data-variant-id]').value = variant.id;
    const price = section.querySelector('.price__current');
    if (price) price.textContent = money(variant.price);
    const btn = form.querySelector('[data-add]');
    btn.disabled = !variant.available;
  });
});
