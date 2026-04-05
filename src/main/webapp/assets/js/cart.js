// Quantity controls
document.querySelectorAll('.qty-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const itemId = this.dataset.item;
    const input = document.querySelector(`.qty-input[data-item="${itemId}"]`);
    const currentValue = parseInt(input.value);
    if (this.classList.contains('minus') && currentValue > 1) {
      input.value = currentValue - 1;
    } else if (this.classList.contains('plus') && currentValue < 10) {
      input.value = currentValue + 1;
    }
    updateTotals();
  });
});

// Remove item
document.querySelectorAll('.item-remove').forEach(btn => {
  btn.addEventListener('click', function () {
    if (confirm('Remove this item from cart?')) {
      this.closest('.cart-item').remove();
      updateCartCount();
      updateTotals();
    }
  });
});

// Update cart count
function updateCartCount() {
  const items = document.querySelectorAll('.cart-item').length;
  document.querySelector('.cart-count-text').textContent = `${items} item${items !== 1 ? 's' : ''} in your cart`;
}

// Update totals
function updateTotals() {
  const items = document.querySelectorAll('.cart-item');
  let subtotal = 0;
  items.forEach(item => {
    const priceText = item.querySelector('.item-price').textContent;
    const price = parseFloat(priceText.replace('$', '').replace(',', ''));
    const qtyInput = item.querySelector('.qty-input');
    const quantity = parseInt(qtyInput.value);
    subtotal += price * quantity;
  });
  const tax = subtotal * 0.09; // 9% tax
  const total = subtotal + tax;
  document.querySelector('.subtotal-amount').textContent = `$${subtotal.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  document.querySelector('.tax-amount').textContent = `$${tax.toFixed(2)}`;
  document.querySelector('.total-amount').textContent = `$${total.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

// Promo code
document.querySelector('.promo-btn').addEventListener('click', function () {
  const promoInput = document.querySelector('.promo-input');
  const code = promoInput.value.trim().toUpperCase();
  if (code === 'SAVE10') {
    alert('Promo code applied! 10% discount');
    promoInput.value = '';
  } else if (code) {
    alert('Invalid promo code');
  }
});

// Checkout
document.querySelector('.checkout-btn').addEventListener('click', function () {
  alert('Proceeding to checkout...');
});

// Recommended items
document.querySelectorAll('.recommended-item').forEach(item => {
  item.addEventListener('click', function () {
    const name = this.querySelector('.rec-name').textContent;
    alert(`Viewing ${name}`);
  });
});

// Initialize
updateTotals();