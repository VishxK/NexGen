// Quantity selector
const qtyInput = document.querySelector('.qty-input');
const minusBtn = document.querySelector('.qty-btn.minus');
const plusBtn = document.querySelector('.qty-btn.plus');
minusBtn.addEventListener('click', () => {
  const currentValue = parseInt(qtyInput.value);
  if (currentValue > 1) {
    qtyInput.value = currentValue - 1;
  }
});
plusBtn.addEventListener('click', () => {
  const currentValue = parseInt(qtyInput.value);
  if (currentValue < 10) {
    qtyInput.value = currentValue + 1;
  }
});

// Color selection
const colorOptions = document.querySelectorAll('.color-option');
const selectedOptionText = document.querySelector('.selected-option');
colorOptions.forEach(option => {
  option.addEventListener('click', function () {
    colorOptions.forEach(opt => opt.classList.remove('active'));
    this.classList.add('active');
    selectedOptionText.textContent = this.dataset.color;
  });
});

// Storage selection
const storageOptions = document.querySelectorAll('.storage-option');
storageOptions.forEach(option => {
  option.addEventListener('click', function () {
    storageOptions.forEach(opt => opt.classList.remove('active'));
    this.classList.add('active');
  });
});

// Thumbnail selection
const thumbnails = document.querySelectorAll('.thumbnail');
thumbnails.forEach(thumbnail => {
  thumbnail.addEventListener('click', function () {
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    this.classList.add('active');
  });
});

// Add to cart
const addToCartBtn = document.querySelector('.btn-add-cart');
addToCartBtn.addEventListener('click', () => {
  const quantity = qtyInput.value;
  const color = document.querySelector('.color-option.active').dataset.color;
  const storage = document.querySelector('.storage-option.active').textContent;
  alert(`Added to cart:\n${quantity}x Galaxy S24 Ultra\n${color}, ${storage}`);

  // Update cart count
  const cartCount = document.querySelector('.cart-count');
  cartCount.textContent = parseInt(cartCount.textContent) + parseInt(quantity);
});

// Wishlist
const wishlistBtn = document.querySelector('.btn-wishlist');
wishlistBtn.addEventListener('click', function () {
  this.classList.toggle('active');
  const svg = this.querySelector('svg');
  if (this.classList.contains('active')) {
    svg.setAttribute('fill', 'currentColor');
    alert('Added to wishlist!');
  } else {
    svg.setAttribute('fill', 'none');
    alert('Removed from wishlist!');
  }
});