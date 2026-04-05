class HeaderContent extends HTMLElement{
    connectedCallback(){
        this.innerHTML = `<!-- Navigation -->
    <nav class="main-nav">
        <div class="nav-container">
            <a href="index.html" class="logo">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                NexGen
            </a>
            <div class="nav-links">
                <a href="index.html" class="nav-link">Home</a>
                <a href="#products" class="nav-link">Products</a>
                <a href="#categories" class="nav-link">Categories</a>
                <a href="#deals" class="nav-link">Deals</a>
                <a href="#support" class="nav-link">Support</a>
                <a href="profile.html" class="nav-link">Account</a>
            </div>
            <div class="nav-actions">
                <button class="icon-button" aria-label="Search">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.35-4.35"></path>
                    </svg>
                </button>
                <a href="cart.html">
                <button class="icon-button" aria-label="Cart">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    <span class="cart-count">0</span>
                </button>
                </a>
                <button class="mobile-menu-toggle" aria-label="Menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
<!--                <nav class="mobile-menu">-->
<!--                    <span><a href="#products" class="nav-link">Products</a></span>-->
<!--                    <span><a href="#categories" class="nav-link">Categories</a></span>-->
<!--                    <span><a href="#deals" class="nav-link">Deals</a></span>-->
<!--                    <span><a href="#support" class="nav-link">Support</a></span>-->
<!--                    <span><a href="profile.html" class="nav-link">Account</a></span>-->
<!--                    </nav>-->
            </div>
        </div>
    </nav>`;
    }
}
customElements.define("header-content",HeaderContent);