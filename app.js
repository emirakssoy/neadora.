/* ============================================
   NEADORA. - E-Commerce Application
   ============================================ */

// ============================================
// PRODUCT DATA
// ============================================

const products = {
    // 13 Packages Total: 8 Pattern, 5 Plain
    packages: [
        // PATTERN DESIGNS (8)
        {
            id: 'pkg-001',
            name: 'Blush Breeze',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'pattern',
            price: 24.99,
            description: 'Soft blush tones with a gentle breeze-inspired pattern. Delicate and feminine.',
            badge: 'Bestseller',
            image: 'images/deodorant-packages/pattern/BlushBreeze.jpeg'
        },
        {
            id: 'pkg-002',
            name: 'Celestial Milk',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'pattern',
            price: 24.99,
            description: 'Dreamy celestial patterns in creamy white tones. Ethereal and enchanting.',
            badge: null,
            image: 'images/deodorant-packages/pattern/CelestialMilk.jpeg'
        },
        {
            id: 'pkg-003',
            name: 'Golden Sage',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'pattern',
            price: 26.99,
            description: 'Warm golden hues meet earthy sage tones. Natural elegance at its finest.',
            badge: null,
            image: 'images/deodorant-packages/pattern/GoldenSage.jpeg'
        },
        {
            id: 'pkg-004',
            name: 'Graphite Calm',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'pattern',
            price: 28.99,
            description: 'Sophisticated graphite patterns with a calming aesthetic. Modern and refined.',
            badge: 'Premium',
            image: 'images/deodorant-packages/pattern/GraphiteCalm.jpeg'
        },
        {
            id: 'pkg-005',
            name: 'Holiday Joy',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'pattern',
            price: 24.99,
            description: 'Festive patterns that celebrate joyful moments. Bright and cheerful.',
            badge: null,
            image: 'images/deodorant-packages/pattern/HolidayJoy.jpeg'
        },
        {
            id: 'pkg-006',
            name: 'Midnight Blue',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'pattern',
            price: 24.99,
            description: 'Deep midnight blue with subtle starlight accents. Mysterious and elegant.',
            badge: 'New',
            image: 'images/deodorant-packages/pattern/MidnightBlue.jpeg'
        },
        {
            id: 'pkg-007',
            name: 'Soft Stardust',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'pattern',
            price: 24.99,
            description: 'Gentle stardust patterns in soft, muted tones. Magical and serene.',
            badge: null,
            image: 'images/deodorant-packages/pattern/SoftStardust.jpeg'
        },
        {
            id: 'pkg-008',
            name: 'Summer Swim',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'pattern',
            price: 24.99,
            description: 'Refreshing summer vibes with playful aquatic patterns. Fun and vibrant.',
            badge: null,
            image: 'images/deodorant-packages/pattern/SummerSwim.jpeg'
        },
        // PLAIN DESIGNS (5)
        {
            id: 'pkg-009',
            name: 'Blush Rose',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'plain',
            price: 19.99,
            description: 'Soft blush rose shade with a matte finish. Understated elegance.',
            badge: null,
            image: 'images/deodorant-packages/plain/BlushRose.jpeg'
        },
        {
            id: 'pkg-010',
            name: 'Cool Mist Blue',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'plain',
            price: 19.99,
            description: 'Cool, calming mist blue. Fresh and serene like morning dew.',
            badge: 'Popular',
            image: 'images/deodorant-packages/plain/CoolMistBlue.jpeg'
        },
        {
            id: 'pkg-011',
            name: 'Sage Green',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'plain',
            price: 22.99,
            description: 'Natural sage green with earthy undertones. Grounding and peaceful.',
            badge: null,
            image: 'images/deodorant-packages/plain/SageGreen.jpeg'
        },
        {
            id: 'pkg-012',
            name: 'Soft Linen',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'plain',
            price: 19.99,
            description: 'Warm linen tone with a soft, natural feel. Classic and timeless.',
            badge: null,
            image: 'images/deodorant-packages/plain/SoftLinen.jpeg'
        },
        {
            id: 'pkg-013',
            name: 'Warm Bronze',
            category: 'Deodorant Package',
            type: 'packages',
            filter: 'plain',
            price: 19.99,
            description: 'Rich warm bronze with subtle shimmer. Luxurious and sophisticated.',
            badge: null,
            image: 'images/deodorant-packages/plain/WarmBronze.jpeg'
        }
    ],
    // 7 Refills Total: 2 Men, 5 Women
    refills: [
        // WOMEN (5)
        {
            id: 'ref-001',
            name: 'Blossom Air',
            category: 'Refill',
            type: 'refills',
            filter: 'women',
            price: 14.99,
            description: 'Light floral notes floating on fresh air. Delicate and uplifting.',
            badge: 'Bestseller',
            image: 'images/refills/women/BlossomAir.jpeg'
        },
        {
            id: 'ref-002',
            name: 'Silent Woods',
            category: 'Refill',
            type: 'refills',
            filter: 'women',
            price: 13.99,
            description: 'Mysterious forest notes with subtle floral undertones. Enchanting and deep.',
            badge: null,
            image: 'images/refills/women/SilentWoods.jpeg'
        },
        {
            id: 'ref-003',
            name: 'Skinwood',
            category: 'Refill',
            type: 'refills',
            filter: 'women',
            price: 12.99,
            description: 'Warm skin-like musk with woody base notes. Intimate and sensual.',
            badge: null,
            image: 'images/refills/women/Skinwood.jpeg'
        },
        {
            id: 'ref-004',
            name: 'Sugar Pop',
            category: 'Refill',
            type: 'refills',
            filter: 'women',
            price: 13.99,
            description: 'Sweet and playful with fruity candy notes. Fun and youthful.',
            badge: 'New',
            image: 'images/refills/women/SugarPop.jpeg'
        },
        {
            id: 'ref-005',
            name: 'Velvet Vanilla',
            category: 'Refill',
            type: 'refills',
            filter: 'women',
            price: 14.99,
            description: 'Rich, creamy vanilla with velvety smooth finish. Warm and comforting.',
            badge: null,
            image: 'images/refills/women/VelvetVanilla.jpeg'
        },
        // MEN (2)
        {
            id: 'ref-006',
            name: 'Azure Citrus',
            category: 'Refill',
            type: 'refills',
            filter: 'men',
            price: 14.99,
            description: 'Fresh citrus burst with cool azure undertones. Energizing and clean.',
            badge: 'Popular',
            image: 'images/refills/men/AzureCitrus.jpeg'
        },
        {
            id: 'ref-007',
            name: 'Warm Nuit',
            category: 'Refill',
            type: 'refills',
            filter: 'men',
            price: 12.99,
            description: 'Warm evening notes with subtle spice. Sophisticated and mysterious.',
            badge: null,
            image: 'images/refills/men/WarmNuit.jpeg'
        }
    ],
    // Fresh Paws Collection (3)
    'fresh-paws': [
        {
            id: 'fp-001',
            name: 'Cherry Rabbits',
            category: 'Fresh Paws Collection',
            type: 'fresh-paws',
            filter: 'collection',
            price: 28.99,
            description: 'Adorable cherry and rabbit pattern. 10% of profits go to animal shelters.',
            badge: 'Charity',
            image: 'images/special-collections/fresh-paws/CherryRabits.jpeg'
        },
        {
            id: 'fp-002',
            name: 'Kitty',
            category: 'Fresh Paws Collection',
            type: 'fresh-paws',
            filter: 'collection',
            price: 28.99,
            description: 'Cute kitty design for cat lovers. 10% of profits go to animal shelters.',
            badge: 'Charity',
            image: 'images/special-collections/fresh-paws/Kitty.jpeg'
        },
        {
            id: 'fp-003',
            name: 'Puppy',
            category: 'Fresh Paws Collection',
            type: 'fresh-paws',
            filter: 'collection',
            price: 28.99,
            description: 'Playful puppy pattern for dog lovers. 10% of profits go to animal shelters.',
            badge: 'Charity',
            image: 'images/special-collections/fresh-paws/Puppy.jpeg'
        }
    ],
    // Christmas Collection (3)
    christmas: [
        {
            id: 'xm-001',
            name: 'Christmas Gold',
            category: 'Christmas Collection',
            type: 'christmas',
            filter: 'collection',
            price: 26.99,
            description: 'Elegant gold holiday design in travel size. Perfect for gifting.',
            badge: 'Limited',
            image: 'images/special-collections/christmas/ChristmasGold(TravelSize).jpeg'
        },
        {
            id: 'xm-002',
            name: 'Christmas Green',
            category: 'Christmas Collection',
            type: 'christmas',
            filter: 'collection',
            price: 26.99,
            description: 'Classic Christmas green with festive charm. Traditional holiday spirit.',
            badge: 'Limited',
            image: 'images/special-collections/christmas/ChristmasGreen.jpeg'
        },
        {
            id: 'xm-003',
            name: 'Christmas Red',
            category: 'Christmas Collection',
            type: 'christmas',
            filter: 'collection',
            price: 26.99,
            description: 'Bold Christmas red for the holiday season. Warm and festive.',
            badge: 'Limited',
            image: 'images/special-collections/christmas/ChristmasRed.jpeg'
        }
    ]
};

// ============================================
// CART STATE
// ============================================

let cart = JSON.parse(localStorage.getItem('neadora-cart')) || [];

// ============================================
// DOM ELEMENTS
// ============================================

const elements = {
    // Navigation
    mobileMenuToggle: document.querySelector('.mobile-menu-toggle'),
    mobileNav: document.querySelector('.mobile-nav'),

    // Pages
    pages: document.querySelectorAll('.page'),

    // Product Grids
    featuredGrid: document.getElementById('featured-products'),
    packagesGrid: document.getElementById('packages-grid'),
    refillsGrid: document.getElementById('refills-grid'),
    freshPawsGrid: document.getElementById('fresh-paws-grid'),
    christmasGrid: document.getElementById('christmas-grid'),

    // Collections
    collectionTabs: document.querySelectorAll('.collection-tab'),
    collectionSections: document.querySelectorAll('.collection-section'),

    // Cart
    cartToggle: document.querySelector('.cart-toggle'),
    cartCount: document.querySelector('.cart-count'),
    cartSidebar: document.getElementById('cart-sidebar'),
    cartItems: document.getElementById('cart-items'),
    cartEmpty: document.getElementById('cart-empty'),
    cartFooter: document.getElementById('cart-footer'),
    cartSubtotal: document.getElementById('cart-subtotal'),

    // Product Modal
    productModal: document.getElementById('product-modal'),

    // Checkout
    checkoutPage: document.getElementById('checkout-page'),
    checkoutForm: document.getElementById('checkout-form'),
    summaryItems: document.getElementById('summary-items'),
    summarySubtotal: document.getElementById('summary-subtotal'),
    summaryShipping: document.getElementById('summary-shipping'),
    summaryTotal: document.getElementById('summary-total'),

    // Order Confirmation
    orderConfirmation: document.getElementById('order-confirmation'),
    orderNumber: document.getElementById('order-number')
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initProducts();
    initCart();
    initFilters();
    initModal();
    initCheckout();
    updateCartUI();
});

// ============================================
// NAVIGATION
// ============================================

function initNavigation() {
    // Mobile menu toggle
    elements.mobileMenuToggle?.addEventListener('click', () => {
        elements.mobileMenuToggle.classList.toggle('active');
        elements.mobileNav.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });

    // Page navigation
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigateToPage(page);
            closeMobileMenu();
        });
    });

    // Collection navigation
    document.querySelectorAll('[data-collection]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const collection = link.dataset.collection;
            navigateToCollection(collection);
            closeMobileMenu();
        });
    });
}

function navigateToPage(pageName) {
    elements.pages.forEach(page => page.classList.remove('active'));
    const targetPage = document.getElementById(`page-${pageName}`);
    if (targetPage) {
        targetPage.classList.add('active');
        window.scrollTo(0, 0);
    }
}

function navigateToCollection(collectionName) {
    // Navigate to collections page
    navigateToPage('collections');

    // Activate the correct tab
    elements.collectionTabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.collection === collectionName ||
            (collectionName && tab.dataset.collection === collectionName)) {
            tab.classList.add('active');
        }
    });

    // Show the correct collection section
    showCollectionSection(collectionName);
}

function showCollectionSection(collection) {
    const freshPawsSection = document.getElementById('collection-fresh-paws');
    const christmasSection = document.getElementById('collection-christmas');

    if (collection === 'all' || !collection) {
        freshPawsSection?.classList.add('active');
        christmasSection?.classList.add('active');
    } else if (collection === 'fresh-paws') {
        freshPawsSection?.classList.add('active');
        christmasSection?.classList.remove('active');
    } else if (collection === 'christmas') {
        freshPawsSection?.classList.remove('active');
        christmasSection?.classList.add('active');
    }
}

function closeMobileMenu() {
    elements.mobileMenuToggle?.classList.remove('active');
    elements.mobileNav?.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

// ============================================
// PRODUCTS
// ============================================

function initProducts() {
    // Render random hero product
    renderHeroProduct();

    // Render featured products (mix of bestsellers)
    const featuredProducts = [
        products.packages[0],
        products.packages[3],
        products.refills[0],
        products.packages[7]
    ];
    renderProducts(elements.featuredGrid, featuredProducts);

    // Render all product grids
    renderProducts(elements.packagesGrid, products.packages);
    renderProducts(elements.refillsGrid, products.refills);
    renderProducts(elements.freshPawsGrid, products['fresh-paws']);
    renderProducts(elements.christmasGrid, products.christmas);
}

function renderHeroProduct() {
    const heroContainer = document.getElementById('hero-random-product');
    if (!heroContainer) return;

    // Get all products and pick a random one
    const allProducts = [
        ...products.packages,
        ...products.refills,
        ...products['fresh-paws'],
        ...products.christmas
    ];

    const randomProduct = allProducts[Math.floor(Math.random() * allProducts.length)];

    heroContainer.innerHTML = `
        <img src="${randomProduct.image}" alt="${randomProduct.name}" class="hero-product-img">
    `;
}

function renderProducts(container, productList) {
    if (!container || !productList) return;

    container.innerHTML = productList.map(product => createProductCard(product)).join('');

    // Add click handlers
    container.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.btn')) {
                openProductModal(card.dataset.productId);
            }
        });
    });

    // Add to cart handlers
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = btn.dataset.productId;
            addToCart(productId, 1);
        });
    });
}

function createProductCard(product) {
    return `
        <div class="product-card" data-product-id="${product.id}" data-filter="${product.filter}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="btn btn-secondary add-to-cart-btn" data-product-id="${product.id}">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}

function findProductById(productId) {
    const allProducts = [
        ...products.packages,
        ...products.refills,
        ...products['fresh-paws'],
        ...products.christmas
    ];
    return allProducts.find(p => p.id === productId);
}

// ============================================
// FILTERS
// ============================================

function initFilters() {
    // Package filters
    const packagesFilters = document.querySelectorAll('#page-packages .filter-btn');
    packagesFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            packagesFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProducts('packages', btn.dataset.filter);
        });
    });

    // Refills filters
    const refillsFilters = document.querySelectorAll('#page-refills .filter-btn');
    refillsFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            refillsFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProducts('refills', btn.dataset.filter);
        });
    });

    // Collection tabs
    elements.collectionTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            elements.collectionTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            showCollectionSection(tab.dataset.collection);
        });
    });

    // Sort selects
    document.querySelectorAll('.sort-select').forEach(select => {
        select.addEventListener('change', (e) => {
            const page = select.closest('.page');
            const grid = page.querySelector('.products-grid');
            sortProducts(grid, e.target.value);
        });
    });
}

function filterProducts(type, filter) {
    const gridId = type === 'packages' ? 'packages-grid' : 'refills-grid';
    const grid = document.getElementById(gridId);
    const cards = grid.querySelectorAll('.product-card');

    cards.forEach(card => {
        if (filter === 'all' || card.dataset.filter === filter) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

function sortProducts(grid, sortBy) {
    const cards = Array.from(grid.querySelectorAll('.product-card'));

    cards.sort((a, b) => {
        const productA = findProductById(a.dataset.productId);
        const productB = findProductById(b.dataset.productId);

        switch (sortBy) {
            case 'price-low':
                return productA.price - productB.price;
            case 'price-high':
                return productB.price - productA.price;
            case 'newest':
                return productB.id.localeCompare(productA.id);
            default:
                return 0;
        }
    });

    cards.forEach(card => grid.appendChild(card));
}

// ============================================
// PRODUCT MODAL
// ============================================

function initModal() {
    // Close modal on overlay click
    elements.productModal?.querySelector('.modal-overlay')?.addEventListener('click', closeProductModal);

    // Close modal on close button
    elements.productModal?.querySelector('.modal-close')?.addEventListener('click', closeProductModal);

    // Quantity controls
    const qtyMinus = elements.productModal?.querySelector('.qty-btn.minus');
    const qtyPlus = elements.productModal?.querySelector('.qty-btn.plus');
    const qtyInput = document.getElementById('modal-quantity');

    qtyMinus?.addEventListener('click', () => {
        const current = parseInt(qtyInput.value);
        if (current > 1) qtyInput.value = current - 1;
    });

    qtyPlus?.addEventListener('click', () => {
        const current = parseInt(qtyInput.value);
        if (current < 10) qtyInput.value = current + 1;
    });

    // Add to cart from modal
    document.getElementById('modal-add-to-cart')?.addEventListener('click', () => {
        const productId = elements.productModal.dataset.productId;
        const quantity = parseInt(document.getElementById('modal-quantity').value);
        addToCart(productId, quantity);
        closeProductModal();
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProductModal();
            closeCart();
        }
    });
}

function openProductModal(productId) {
    const product = findProductById(productId);
    if (!product) return;

    elements.productModal.dataset.productId = productId;

    const modalImageContainer = document.getElementById('modal-image');
    modalImageContainer.innerHTML = `<img src="${product.image}" alt="${product.name}">`;
    document.getElementById('modal-category').textContent = product.category;
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-price').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modal-description').textContent = product.description;
    document.getElementById('modal-quantity').value = 1;

    elements.productModal.classList.add('active');
    document.body.classList.add('no-scroll');
}

function closeProductModal() {
    elements.productModal?.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

// ============================================
// CART
// ============================================

function initCart() {
    // Toggle cart
    elements.cartToggle?.addEventListener('click', toggleCart);

    // Close cart on overlay click
    elements.cartSidebar?.querySelector('.cart-overlay')?.addEventListener('click', closeCart);

    // Close cart on close button
    elements.cartSidebar?.querySelector('.cart-close')?.addEventListener('click', closeCart);

    // Checkout button
    document.getElementById('checkout-btn')?.addEventListener('click', openCheckout);
}

function toggleCart() {
    elements.cartSidebar?.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
}

function closeCart() {
    elements.cartSidebar?.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

function addToCart(productId, quantity = 1) {
    const product = findProductById(productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity = Math.min(existingItem.quantity + quantity, 10);
    } else {
        cart.push({
            id: productId,
            quantity: quantity
        });
    }

    saveCart();
    updateCartUI();

    // Show cart sidebar briefly
    elements.cartSidebar?.classList.add('active');
    document.body.classList.add('no-scroll');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = Math.min(newQuantity, 10);
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('neadora-cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.textContent = totalItems;
    elements.cartCount.classList.toggle('visible', totalItems > 0);

    // Update cart items
    if (cart.length === 0) {
        elements.cartEmpty.style.display = 'flex';
        elements.cartItems.style.display = 'none';
        elements.cartFooter.style.display = 'none';
    } else {
        elements.cartEmpty.style.display = 'none';
        elements.cartItems.style.display = 'block';
        elements.cartFooter.style.display = 'block';

        elements.cartItems.innerHTML = cart.map(item => {
            const product = findProductById(item.id);
            if (!product) return '';

            return `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="cart-item-info">
                        <h4 class="cart-item-name">${product.name}</h4>
                        <span class="cart-item-variant">${product.category}</span>
                        <span class="cart-item-price">$${product.price.toFixed(2)}</span>
                        <div class="cart-item-actions">
                            <div class="cart-qty">
                                <button onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})">−</button>
                                <span>${item.quantity}</span>
                                <button onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})">+</button>
                            </div>
                            <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">Remove</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Update subtotal
        const subtotal = calculateSubtotal();
        elements.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    }
}

function calculateSubtotal() {
    return cart.reduce((sum, item) => {
        const product = findProductById(item.id);
        return sum + (product ? product.price * item.quantity : 0);
    }, 0);
}

// ============================================
// CHECKOUT
// ============================================

function initCheckout() {
    // Back button
    document.getElementById('checkout-back')?.addEventListener('click', () => {
        elements.checkoutPage.classList.remove('active');
        document.body.classList.remove('no-scroll');
    });

    // Shipping options
    document.querySelectorAll('input[name="shipping"]').forEach(input => {
        input.addEventListener('change', updateCheckoutTotals);
    });

    // Form submission
    elements.checkoutForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        completeOrder();
    });
}

function openCheckout() {
    closeCart();
    updateCheckoutSummary();
    elements.checkoutPage.classList.add('active');
    document.body.classList.add('no-scroll');
}

function updateCheckoutSummary() {
    // Render items
    elements.summaryItems.innerHTML = cart.map(item => {
        const product = findProductById(item.id);
        if (!product) return '';

        return `
            <div class="summary-item">
                <img src="${product.image}" alt="${product.name}">
                <div class="summary-item-info">
                    <span class="summary-item-name">${product.name}</span>
                    <span class="summary-item-qty">Qty: ${item.quantity}</span>
                </div>
                <span class="summary-item-price">$${(product.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    }).join('');

    updateCheckoutTotals();
}

function updateCheckoutTotals() {
    const subtotal = calculateSubtotal();
    const shippingMethod = document.querySelector('input[name="shipping"]:checked')?.value;
    const shipping = shippingMethod === 'express' ? 9.99 : (subtotal >= 50 ? 0 : 4.99);
    const total = subtotal + shipping;

    elements.summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
    elements.summaryShipping.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
    elements.summaryTotal.textContent = `$${total.toFixed(2)}`;
}

function completeOrder() {
    // Generate order number
    const orderNum = 'NEA-' + Math.random().toString(36).substr(2, 6).toUpperCase();
    elements.orderNumber.textContent = `#${orderNum}`;

    // Clear cart
    cart = [];
    saveCart();
    updateCartUI();

    // Show confirmation
    elements.checkoutPage.classList.remove('active');
    elements.orderConfirmation.classList.add('active');
}

function continueShopping() {
    elements.orderConfirmation.classList.remove('active');
    document.body.classList.remove('no-scroll');
    navigateToPage('home');
}

// ============================================
// GLOBAL FUNCTIONS (for onclick handlers)
// ============================================

window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;
window.closeCart = closeCart;
window.continueShopping = continueShopping;
