// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Navbar hide on scroll down, show on scroll up
let lastScroll = 0;
const navbar = document.querySelector('.main-nav');
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll <= 0) {
    navbar.style.transform = 'translateY(0)';
    return;
  }
  if (currentScroll > lastScroll && currentScroll > 100) {
    // Scrolling down
    navbar.style.transform = 'translateY(-100%)';
  } else {
    // Scrolling up
    navbar.style.transform = 'translateY(0)';
  }
  lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in-up');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.collection-card, .product-card, .story-content').forEach(el => {
  observer.observe(el);
});

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = this.querySelector('.newsletter-input').value;

    // Add your newsletter subscription logic here
    alert(`Thank you for subscribing with: ${email}`);
    this.reset();
  });
}

// Wishlist button functionality
document.querySelectorAll('.wishlist-btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.preventDefault();
    this.classList.toggle('active');

    // Add your wishlist logic here
    const svg = this.querySelector('svg');
    if (this.classList.contains('active')) {
      svg.setAttribute('fill', 'currentColor');
    } else {
      svg.setAttribute('fill', 'none');
    }
  });
});

// Mobile menu toggle (basic implementation)
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', function () {
    this.classList.toggle('active');

    // Toggle menu spans animation
    const spans = this.querySelectorAll('span');
    if (this.classList.contains('active')) {
      spans[0].style.transform = 'rotate(45deg) translateY(8px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }

    // Note: Mobile menu dropdown would require additional CSS and HTML structure
    alert('Mobile menu functionality - implement dropdown based on your needs');
  });
}

// Add to cart functionality (placeholder)
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', function (e) {
    // Only trigger if not clicking wishlist button
    if (!e.target.closest('.wishlist-btn')) {
      // Add your product detail/add to cart logic here
      console.log('Product clicked');
    }
  });
});

// Parallax effect for hero image (subtle)
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroImage = document.querySelector('.hero-image');
  if (heroImage && scrolled < window.innerHeight) {
    heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});

// Search button functionality
const searchButton = document.querySelector('.icon-button[aria-label="Search"]');
if (searchButton) {
  searchButton.addEventListener('click', function () {
    // Add your search modal/overlay logic here
    alert('Search functionality would open here');
  });
}

// Cart button functionality
const cartButton = document.querySelector('.icon-button[aria-label="Cart"]');
if (cartButton) {
  cartButton.addEventListener('click', function () {
    // Add your cart drawer/modal logic here
    alert('Cart drawer would open here');
  });
}