// Initialize AOS
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

// Add mobile menu event listener
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', toggleMobileMenu);
    }
});

// Global cart variable
let cart;

// Global function to show cart modal
function showCartModal() {
    console.log('=== showCartModal DEBUG START ===');
    console.log('Cart object:', cart);
    console.log('Cart type:', typeof cart);
    
    if (!cart) {
        console.error('ERROR: Cart object is null or undefined');
        alert('Cart not initialized. Please refresh the page.');
        return;
    }
    
    console.log('Cart showCartModal method:', typeof cart.showCartModal);
    
    if (typeof cart.showCartModal === 'function') {
        console.log('Calling cart.showCartModal()...');
        try {
            cart.showCartModal();
            console.log('cart.showCartModal() called successfully');
        } catch (error) {
            console.error('ERROR calling cart.showCartModal():', error);
            alert('Error opening cart: ' + error.message);
        }
    } else {
        console.error('ERROR: cart.showCartModal is not a function');
        alert('Cart modal function not available. Please refresh the page.');
    }
    
    console.log('=== showCartModal DEBUG END ===');
}

// Search Modal Functions
function toggleSearchModal() {
    const modal = document.getElementById('searchModal');
    modal.classList.toggle('hidden');
}

// Login Modal Functions
function toggleLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.classList.toggle('hidden');
}

function showLogin() {
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('signupForm').classList.add('hidden');
    document.getElementById('loginTab').classList.add('bg-white', 'text-gray-900', 'shadow-sm');
    document.getElementById('loginTab').classList.remove('text-gray-500');
    document.getElementById('signupTab').classList.remove('bg-white', 'text-gray-900', 'shadow-sm');
    document.getElementById('signupTab').classList.add('text-gray-500');
}

function showSignup() {
    document.getElementById('signupForm').classList.remove('hidden');
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupTab').classList.add('bg-white', 'text-gray-900', 'shadow-sm');
    document.getElementById('signupTab').classList.remove('text-gray-500');
    document.getElementById('loginTab').classList.remove('bg-white', 'text-gray-900', 'shadow-sm');
    document.getElementById('loginTab').classList.add('text-gray-500');
}

// Newsletter Subscription Function
function subscribeNewsletter() {
    const email = document.querySelector('.newsletter-form input[type="email"]').value;
    
    if (email) {
        // Simulate API call
        alert('Thank you for subscribing to our newsletter!');
        document.querySelector('.newsletter-form input[type="email"]').value = '';
    } else {
        alert('Please enter a valid email address.');
    }
}

// Search functionality
function clearSearch() {
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').classList.add('hidden');
    document.getElementById('resultsContainer').innerHTML = '';
}

function performSearch(event) {
    event.preventDefault();
    const searchTerm = document.getElementById('searchInput').value.trim();
    const searchProducts = document.getElementById('searchProducts').checked;
    const searchBlog = document.getElementById('searchBlog').checked;
    const searchAll = document.getElementById('searchAll').checked;
    
    if (!searchTerm) {
        alert('Please enter a search term');
        return;
    }
    
    const results = [];
    
    // Real product data from shop.html
    const products = [
        { name: 'Gilmore Girls Sock Sets - Hand Dyed Yarn', description: 'Hand Dyed Yarn, Sock Set', price: '₱2,071.01' },
        { name: 'Black Faux Fur Poms', description: 'Faux Fur Premium - Only 7 left', price: '₱357.14' },
        { name: '90\'s Roller Skates Sock Set', description: 'Hand Dyed Yarn - Primary Fiber: Wool', price: '₱2,083.33' },
        { name: 'Oh, The Places You\'ll Go! Yarn', description: 'Hand Dyed Yarn - Inspired by Dr. Seuss', price: '₱2,071.01' },
        { name: 'Caramel Faux Fur Poms', description: 'Faux Fur Premium - Soft and fluffy', price: '₱357.14' },
        { name: 'Dragonfly Inn Sock Set', description: 'Hand Dyed Yarn - Gilmore Girls Collection', price: '₱2,071.01' },
        { name: 'Princess Bride Stitch Marker Sets', description: 'Stitch Markers - Movie themed collection', price: '₱714.29' },
        { name: 'Gilmore Girls Stitch Marker Sets', description: 'Stitch Markers - TV show collection', price: '₱714.29' },
        { name: 'Faux Fur Pompom', description: 'Premium Faux Fur - Various colors available', price: '₱357.14' },
        { name: 'Crochet Pattern Collection', description: 'Digital patterns for various skill levels', price: '₱500.00' }
    ];
    
    if (searchProducts || searchAll) {
        const matchingProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        matchingProducts.forEach(product => {
            results.push({
                type: 'product',
                title: product.name,
                url: 'shop.html',
                description: `${product.description} - ${product.price}`
            });
        });
    }
    
    if (searchBlog || searchAll) {
        const blogPosts = [
            { title: 'Getting Started with Crochet', description: 'A beginner\'s guide to crochet basics and essential techniques' },
            { title: 'Color Theory in Yarn Crafts', description: 'Learn how to choose perfect color combinations for your projects' },
            { title: 'Hygge Home Decor Ideas', description: 'Create cozy spaces with handmade decorative items' },
            { title: 'Seasonal Crafting Tips', description: 'Adapt your crafting projects to different seasons' }
        ];
        
        const matchingBlogPosts = blogPosts.filter(post => 
            post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        matchingBlogPosts.forEach(post => {
            results.push({
                type: 'blog',
                title: post.title,
                url: 'blog.html',
                description: post.description
            });
        });
    }
    
    displaySearchResults(results, searchTerm);
}

function displaySearchResults(results, searchTerm) {
    const resultsContainer = document.getElementById('resultsContainer');
    const searchResults = document.getElementById('searchResults');
    
    if (results.length === 0) {
        resultsContainer.innerHTML = `<p class="text-gray-500 text-sm">No results found for "${searchTerm}"</p>`;
    } else {
        resultsContainer.innerHTML = results.map(result => `
            <div class="p-3 border border-gray-200 rounded-md hover:bg-gray-50 transition">
                <div class="flex items-start justify-between">
                    <div class="flex-1">
                        <div class="flex items-center gap-2 mb-1">
                            <span class="text-xs px-2 py-1 rounded-full ${
                                result.type === 'product' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                            }">${result.type}</span>
                            <h5 class="font-medium text-sm">${result.title}</h5>
                        </div>
                        <p class="text-xs text-gray-600 mb-2">${result.description}</p>
                        <a href="${result.url}" class="text-xs text-amber-600 hover:text-amber-700">View →</a>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    searchResults.classList.remove('hidden');
}

// Login Form Validation and Submission
function handleLogin(event) {
    event.preventDefault();
    const email = document.querySelector('#loginForm input[type="email"]').value;
    const password = document.querySelector('#loginForm input[type="password"]').value;
    
    if (email && password) {
        // Set login status
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        alert('Login successful! Welcome back!');
        toggleLoginModal();
    } else {
        alert('Please fill in all required fields.');
    }
}

// Signup Form Validation and Submission
function handleSignup(event) {
    event.preventDefault();
    const firstName = document.querySelector('#signupForm input[placeholder="First name"]').value;
    const lastName = document.querySelector('#signupForm input[placeholder="Last name"]').value;
    const email = document.querySelector('#signupForm input[type="email"]').value;
    const password = document.querySelector('#signupForm input[type="password"]').value;
    const confirmPassword = document.querySelector('#signupForm input[placeholder="Confirm your password"]').value;
    const terms = document.querySelector('#signupForm input[type="checkbox"]').checked;
    
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        alert('Please fill in all required fields.');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
    }
    
    if (!terms) {
        alert('Please accept the terms and conditions.');
        return;
    }
    
    // Set login status after successful signup
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    alert('Account created successfully! Welcome to our community!');
    toggleLoginModal();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Feather Icons
    feather.replace();
    
    // Initialize cart
    console.log('=== CART INITIALIZATION START ===');
    console.log('Initializing cart...');
    
    try {
        cart = new ShoppingCart();
        console.log('Cart initialized successfully:', cart);
        console.log('Cart constructor type:', typeof ShoppingCart);
        console.log('Cart instance methods:', Object.getOwnPropertyNames(Object.getPrototypeOf(cart)));
        
        // Make cart globally accessible
        window.cart = cart;
        console.log('Cart attached to window:', window.cart);
        console.log('showCartModal function available:', typeof cart.showCartModal);
        
        // Test cart modal function immediately
        if (typeof cart.showCartModal === 'function') {
            console.log('✓ Cart showCartModal method is available');
        } else {
            console.error('✗ Cart showCartModal method is NOT available');
        }
        
    } catch (error) {
        console.error('ERROR initializing cart:', error);
        alert('Failed to initialize shopping cart: ' + error.message);
    }
    
    console.log('=== CART INITIALIZATION END ===');
    
    // Add cart icon click listener
    const cartIcon = document.getElementById('cart-icon');
    console.log('Cart icon element found:', cartIcon);
    
    if (cartIcon) {
        console.log('Setting up cart icon event listener');
        cartIcon.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Cart icon clicked via event listener!');
            
            if (cart && typeof cart.showCartModal === 'function') {
                console.log('Calling cart.showCartModal()');
                cart.showCartModal();
            } else {
                console.error('Cart or showCartModal not available');
                alert('Cart not available. Please refresh the page.');
            }
        });
    } else {
        console.error('Cart icon element not found!');
    }
    
    // Add newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            subscribeNewsletter();
        });
    }
    
    // Search form
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', performSearch);
    }
    
    // Search all checkbox logic
    const searchAllCheckbox = document.getElementById('searchAll');
    const searchProductsCheckbox = document.getElementById('searchProducts');
    const searchBlogCheckbox = document.getElementById('searchBlog');
    
    if (searchAllCheckbox && searchProductsCheckbox && searchBlogCheckbox) {
        searchAllCheckbox.addEventListener('change', function() {
            if (this.checked) {
                searchProductsCheckbox.checked = false;
                searchBlogCheckbox.checked = false;
            }
        });
        
        [searchProductsCheckbox, searchBlogCheckbox].forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                if (this.checked) {
                    searchAllCheckbox.checked = false;
                }
            });
        });
    }

    // Add login form submission
    const loginForm = document.querySelector('#loginForm form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Add signup form submission
    const signupForm = document.querySelector('#signupForm form');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Contact Form Handling
    const contactForm = document.querySelector('form');
    if (contactForm && !contactForm.classList.contains('newsletter-form')) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We\'ll get back to you soon.');
        });
    }
    
    // Tab buttons
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active', 'border-amber-600', 'text-amber-600'));
            this.classList.add('active', 'border-amber-600', 'text-amber-600');
        });
    });
    
    // Quantity buttons
    const quantityInput = document.querySelector('input[type="number"]');
    if (quantityInput) {
        document.querySelectorAll('.quantity-button').forEach(button => {
            button.addEventListener('click', function() {
                if (this.querySelector('i').getAttribute('data-feather') === 'plus') {
                    quantityInput.value = parseInt(quantityInput.value) + 1;
                } else if (quantityInput.value > 1) {
                    quantityInput.value = parseInt(quantityInput.value) - 1;
                }
            });
        });
    }
    
    // Initialize quantity controls if on product detail page
    const quantityInputDetail = document.getElementById('quantity');
    if (quantityInputDetail) {
        // Set initial value
        quantityInputDetail.value = 1;
        
        // Add event listeners for quantity buttons
        const decreaseBtn = document.querySelector('[onclick="updateQuantity(-1)"]');
        const increaseBtn = document.querySelector('[onclick="updateQuantity(1)"]');
        
        if (decreaseBtn) {
            decreaseBtn.addEventListener('click', function(e) {
                e.preventDefault();
                updateQuantity(-1);
            });
        }
        
        if (increaseBtn) {
            increaseBtn.addEventListener('click', function(e) {
                e.preventDefault();
                updateQuantity(1);
            });
        }
    }
    
    // Debug: Test cart functionality
    console.log('Cart object:', cart);
    console.log('Window cart:', window.cart);
    if (cart && typeof cart.showCartModal === 'function') {
        console.log('Cart showCartModal is available');
    } else {
        console.error('Cart showCartModal is not available');
    }
 });

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    const searchModal = document.getElementById('searchModal');
    const loginModal = document.getElementById('loginModal');
    
    if (e.target === searchModal) {
        searchModal.classList.add('hidden');
    }
    
    if (e.target === loginModal) {
        loginModal.classList.add('hidden');
    }
});

// Blog Search Function
function searchBlog() {
    const searchTerm = document.getElementById('blogSearch').value.toLowerCase();
    const blogPosts = document.querySelectorAll('.blog-post');
    
    blogPosts.forEach(post => {
        const title = post.querySelector('h3').textContent.toLowerCase();
        const content = post.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || content.includes(searchTerm)) {
            post.style.display = 'block';
        } else {
            post.style.display = 'none';
        }
    });
}

// Category Filter Function
function filterByCategory(category) {
    const blogPosts = document.querySelectorAll('.blog-post');
    
    blogPosts.forEach(post => {
        if (category === 'all' || post.dataset.category === category) {
            post.style.display = 'block';
        } else {
            post.style.display = 'none';
        }
    });
    
    // Update active category
    document.querySelectorAll('.category-link').forEach(link => {
        link.classList.remove('text-amber-600', 'font-semibold');
        link.classList.add('text-gray-600');
    });
    
    event.target.classList.remove('text-gray-600');
    event.target.classList.add('text-amber-600', 'font-semibold');
}

// Product filtering function
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    const categoryLinks = document.querySelectorAll('.sidebar ul li a');
    
    // Remove active class from all category links
    categoryLinks.forEach(link => {
        link.classList.remove('text-amber-600', 'font-semibold');
        link.classList.add('text-gray-600', 'hover:text-amber-600');
    });
    
    // Add active class to clicked category
    if (event && event.target) {
        event.target.classList.remove('text-gray-600', 'hover:text-amber-600');
        event.target.classList.add('text-amber-600', 'font-semibold');
    }
    
    products.forEach(product => {
         const productBadge = product.querySelector('.product-badge');
         const starSellerBadge = product.querySelector('.bg-purple-600');
         const lowStockBadge = product.querySelector('.bg-red-600');
         const limitedEditionBadge = product.querySelector('.bg-green-600');
         const productStock = product.dataset.stock;
         const productEdition = product.dataset.edition;
         
         let shouldShow = false;
         
         switch(category) {
             case 'all':
                 shouldShow = true;
                 break;
             case 'star-seller':
                 shouldShow = (starSellerBadge && starSellerBadge.textContent.includes('Star Seller')) || 
                            (productBadge && productBadge.textContent.includes('Star Seller'));
                 break;
             case 'low-stock':
                 shouldShow = (lowStockBadge && lowStockBadge.textContent.includes('Low Stock')) ||
                            productStock === 'low' || 
                            (productBadge && productBadge.textContent.includes('Low Stock')) ||
                            product.dataset.lowStock ||
                            product.querySelector('.low-stock-indicator');
                 break;
             case 'limited-edition':
                 shouldShow = (limitedEditionBadge && limitedEditionBadge.textContent.includes('Limited Edition')) ||
                            productEdition === 'limited' || 
                            (productBadge && productBadge.textContent.includes('Limited Edition')) ||
                            product.dataset.limitedEdition ||
                            product.querySelector('.limited-edition-indicator');
                 break;
             default:
                 shouldShow = true;
         }
        
        if (shouldShow) {
            product.style.display = 'block';
            product.classList.remove('hidden');
        } else {
            product.style.display = 'none';
            product.classList.add('hidden');
        }
    });
    
    // Update active category filter for other filter elements
     document.querySelectorAll('.category-filter').forEach(link => {
         link.classList.remove('bg-amber-50', 'text-amber-600');
         link.classList.add('text-gray-700');
     });
     
     // Add active class to clicked filter
     if (event && event.target && event.target.classList.contains('category-filter')) {
         event.target.classList.add('bg-amber-50', 'text-amber-600');
         event.target.classList.remove('text-gray-700');
     }
 }

// Apply combined filters (price and availability)
function applyFilters() {
    const products = document.querySelectorAll('.product-card');
    const priceFilter = document.getElementById('priceFilter').value;
    const lowStockFilter = document.getElementById('lowStockFilter').checked;
    const outOfStockFilter = document.getElementById('outOfStockFilter').checked;
    
    products.forEach(product => {
        let shouldShow = true;
        const price = parseFloat(product.dataset.productPrice);
        const lowStockBadge = product.querySelector('.bg-red-600');
        const isOutOfStock = product.dataset.outOfStock === 'true';
        
        // Price filtering
        if (priceFilter !== 'all') {
            switch(priceFilter) {
                case 'under-10':
                    shouldShow = shouldShow && price < 500;
                    break;
                case '10-25':
                    shouldShow = shouldShow && price >= 500 && price <= 1000;
                    break;
                case '25-50':
                    shouldShow = shouldShow && price > 1000 && price <= 2000;
                    break;
                case 'over-50':
                    shouldShow = shouldShow && price > 2000;
                    break;
            }
        }
        
        // Availability filtering
        if (lowStockFilter || outOfStockFilter) {
            let availabilityMatch = false;
            
            if (lowStockFilter && (lowStockBadge && lowStockBadge.textContent.includes('Low Stock'))) {
                availabilityMatch = true;
            }
            
            if (outOfStockFilter && isOutOfStock) {
                availabilityMatch = true;
            }
            
            shouldShow = shouldShow && availabilityMatch;
        }
        
        if (shouldShow) {
             product.style.display = 'block';
         } else {
             product.style.display = 'none';
         }
     });
 }

// Sort products function
function sortProducts() {
    const sortValue = document.getElementById('sortSelect').value;
    const productGrid = document.querySelector('.grid');
    const products = Array.from(document.querySelectorAll('.product-card'));
    
    let sortedProducts;
    
    switch(sortValue) {
        case 'price-low-high':
            sortedProducts = products.sort((a, b) => {
                const priceA = parseFloat(a.dataset.productPrice);
                const priceB = parseFloat(b.dataset.productPrice);
                return priceA - priceB;
            });
            break;
        case 'price-high-low':
            sortedProducts = products.sort((a, b) => {
                const priceA = parseFloat(a.dataset.productPrice);
                const priceB = parseFloat(b.dataset.productPrice);
                return priceB - priceA;
            });
            break;
        case 'newest':
            sortedProducts = products.sort((a, b) => {
                const idA = parseInt(a.dataset.productId);
                const idB = parseInt(b.dataset.productId);
                return idB - idA; // Higher ID = newer
            });
            break;
        case 'best-selling':
            // Sort by Star Seller badge first, then by price
            sortedProducts = products.sort((a, b) => {
                const starSellerA = a.querySelector('.bg-purple-600') ? 1 : 0;
                const starSellerB = b.querySelector('.bg-purple-600') ? 1 : 0;
                if (starSellerA !== starSellerB) {
                    return starSellerB - starSellerA;
                }
                const priceA = parseFloat(a.dataset.productPrice);
                const priceB = parseFloat(b.dataset.productPrice);
                return priceA - priceB;
            });
            break;
        case 'featured':
        default:
            // Default order (by product ID)
            sortedProducts = products.sort((a, b) => {
                const idA = parseInt(a.dataset.productId);
                const idB = parseInt(b.dataset.productId);
                return idA - idB;
            });
            break;
    }
    
    // Clear and re-append sorted products
    productGrid.innerHTML = '';
    sortedProducts.forEach(product => {
        productGrid.appendChild(product);
    });
}

// Smooth Scroll Function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Product Search Function
function searchProducts() {
    const searchTerm = document.getElementById('productSearch').value.toLowerCase();
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Shopping Cart System
class ShoppingCart {
    constructor() {
        console.log('Initializing ShoppingCart...');
        this.items = [];
        this.loadCart();
        console.log('ShoppingCart initialized with items:', this.items);
    }

    loadCart() {
        console.log('Loading cart from localStorage...');
        const savedCart = localStorage.getItem('handmadeHyggeCart');
        console.log('Raw localStorage data:', savedCart);
        
        if (savedCart) {
            try {
                this.items = JSON.parse(savedCart);
                console.log('Parsed cart items:', this.items);
            } catch (error) {
                console.error('Error parsing cart data:', error);
                this.items = [];
            }
        } else {
            console.log('No saved cart found, starting with empty cart');
            this.items = [];
        }
        
        console.log('Final cart items after loading:', this.items);
        this.updateCartUI();
    }

    saveCart() {
        localStorage.setItem('handmadeHyggeCart', JSON.stringify(this.items));
    }

    addItem(productName, price, image = '', id = null) {
        console.log('Adding item to cart:', { productName, price, image, id });
        console.log('Current cart items before adding:', this.items);
        
        const itemId = id || Date.now().toString();
        const existingItem = this.items.find(item => item.name === productName);
        
        if (existingItem) {
            existingItem.quantity += 1;
            console.log('Updated existing item quantity:', existingItem);
        } else {
            // Handle both string and number price values
            const cleanPrice = typeof price === 'string' ? parseFloat(price.replace(/[^0-9.]/g, '')) : parseFloat(price);
            const newItem = {
                id: itemId,
                name: productName,
                price: cleanPrice,
                image: image,
                quantity: 1
            };
            this.items.push(newItem);
            console.log('Added new item:', newItem);
        }
        
        console.log('Cart items after adding:', this.items);
        this.saveCart();
        console.log('Cart saved to localStorage');
        this.updateCartUI();
        console.log('Cart UI updated');
        this.showCartNotification(productName);
    }

    removeItem(itemId) {
        this.items = this.items.filter(item => item.id !== itemId);
        this.saveCart();
        this.updateCartUI();
        this.updateCartModal();
    }

    updateQuantity(itemId, newQuantity) {
        const item = this.items.find(item => item.id === itemId);
        if (item) {
            if (newQuantity <= 0) {
                this.removeItem(itemId);
            } else {
                item.quantity = newQuantity;
                this.saveCart();
                this.updateCartUI();
                this.updateCartModal();
            }
        }
    }

    clearCart() {
        this.items = [];
        this.saveCart();
        this.updateCartUI();
        this.updateCartModal();
    }

    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    getTotalPrice() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    updateCartUI() {
        console.log('Updating cart UI...');
        const totalItems = this.getTotalItems();
        
        // Update the main cart count element
        const cartCountElement = document.getElementById('cart-count');
        if (cartCountElement) {
            cartCountElement.textContent = totalItems;
            console.log('Updated cart count to:', totalItems);
        }
        
        // Also update any cart badges (for backward compatibility)
        const cartIcons = document.querySelectorAll('[data-feather="shopping-bag"]');
        cartIcons.forEach((icon, index) => {
            const parent = icon.parentElement;
            let badge = parent.querySelector('.cart-badge');
            
            if (totalItems > 0) {
                if (!badge) {
                    badge = document.createElement('span');
                    badge.className = 'cart-badge absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center';
                    parent.style.position = 'relative';
                    parent.appendChild(badge);
                }
                badge.textContent = totalItems;
            } else if (badge) {
                badge.remove();
            }
        });
        
        console.log('Cart UI update completed');
    }

    showCartNotification(productName) {
        // Disabled - using showAddToCartSuccess instead to avoid duplicate notifications
        // This prevents the old simple notification from showing
        return;
    }

    updateCartModal() {
        const cartModal = document.getElementById('cartModal');
        if (cartModal && cartModal.style.display !== 'none') {
            this.showCartModal();
        }
    }

    showCartModal() {
        console.log('showCartModal called!');
        
        // Remove existing modal if any
        const existingModal = document.getElementById('cartModal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Create new modal
        const cartModal = this.createCartModal();
        document.body.appendChild(cartModal);
        
        // Render cart items first
        this.renderCartItems();
        
        // Force display with proper styles
        cartModal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex !important;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            opacity: 1;
            visibility: visible;
        `;
        
        // Mobile-specific cart modal handling
        cartModal.addEventListener('touchmove', function(e) {
            e.preventDefault();
        }, { passive: false });
        
        // Handle modal backdrop clicks on mobile
        cartModal.addEventListener('click', function(e) {
            if (e.target === cartModal) {
                cart.hideCartModal();
            }
        });
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
        
        // Initialize feather icons
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
        
        // Animate modal content
        setTimeout(() => {
            const modalContent = document.getElementById('cartModalContent');
            if (modalContent) {
                modalContent.style.transform = 'scale(1)';
                modalContent.style.opacity = '1';
            }
        }, 50);
        
        console.log('Cart modal displayed successfully with items:', this.items.length);
    }

    hideCartModal() {
        const cartModal = document.getElementById('cartModal');
        const modalContent = document.getElementById('cartModalContent');
        
        if (cartModal && modalContent) {
            // Animate modal disappearance
            modalContent.style.transform = 'scale(0.95)';
            modalContent.style.opacity = '0';
            
            setTimeout(() => {
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 200);
        }
    }

    createCartModal() {
        const modal = document.createElement('div');
        modal.id = 'cartModal';
        modal.className = 'modal-overlay';
        modal.style.display = 'none';
        
        modal.innerHTML = `
            <div class="modal-container product-modal-container" id="cartModalContent">
                <div class="modal-header">
                    <h2 class="modal-title">Shopping Cart</h2>
                    <button onclick="cart.hideCartModal()" class="modal-close">
                        <i data-feather="x" class="w-6 h-6"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <div id="cartItems" class="overflow-y-auto" style="max-height: 400px;">
                        <!-- Cart items will be rendered here -->
                    </div>
                    
                    <div class="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
                        <span class="text-lg font-semibold text-gray-700">Total Amount:</span>
                        <span id="cartTotal" class="product-price">₱0</span>
                    </div>
                </div>
                
                <div class="modal-footer">
                    <button onclick="cart.clearCart()" class="modal-button modal-button-secondary">
                        <i data-feather="trash-2" class="w-4 h-4"></i>
                        Clear Cart
                    </button>
                    <button onclick="proceedToCheckout()" class="modal-button modal-button-primary">
                        <i data-feather="credit-card" class="w-5 h-5"></i>
                        Checkout
                    </button>
                </div>
            </div>
        `;
        
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.hideCartModal();
            }
        });
        
        return modal;
    }

    renderCartItems() {
        const cartItemsContainer = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        if (!cartItemsContainer) return;
        
        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="text-center py-12 text-gray-500">
                    <div class="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                        <i data-feather="shopping-bag" class="w-10 h-10 text-gray-400"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-gray-700 mb-2">Your cart is empty</h3>
                    <p class="text-sm text-gray-500">Add some beautiful handmade items to get started!</p>
                </div>
            `;
        } else {
            cartItemsContainer.innerHTML = this.items.map(item => `
                <div class="flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 rounded-lg px-2">
                    <div class="flex items-center space-x-4">
                        <div class="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden">
                            ${item.image ? `<img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">` : '<i data-feather="package" class="w-8 h-8 text-gray-400"></i>'}
                        </div>
                        <div class="flex-1">
                            <h3 class="font-semibold text-gray-800 text-sm leading-tight">${item.name}</h3>
                            <p class="text-amber-600 font-medium text-sm mt-1">₱${item.price.toLocaleString()} each</p>
                            <p class="text-xs text-gray-500 mt-1">Subtotal: ₱${(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <button onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})" class="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center">
                            <i data-feather="minus" class="w-3 h-3"></i>
                        </button>
                        <span class="w-8 text-center font-semibold text-sm">${item.quantity}</span>
                        <button onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})" class="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
                            <i data-feather="plus" class="w-3 h-3"></i>
                        </button>
                        <button onclick="cart.removeItem('${item.id}')" class="ml-2 w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 text-red-600 flex items-center justify-center">
                            <i data-feather="trash-2" class="w-3 h-3"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        }
        
        if (cartTotal) {
            cartTotal.textContent = `₱${this.getTotalPrice().toLocaleString()}`;
        }
        
        feather.replace();
    }
}

// Cart will be initialized after DOM loads

// Legacy function for backward compatibility - now shows quantity modal
function addToCart(productName, price, image = '', productId = null) {
    showQuantityModal(productName, price, image, productId);
}

// Show quantity selection modal before adding to cart
function showQuantityModal(productName, price, image = '', productId = null) {
    // Remove existing modal if any
    const existingModal = document.getElementById('quantityModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modalHTML = `
        <div id="quantityModal" class="modal-overlay">
            <div class="modal-container product-modal-container">
                <div class="modal-header">
                    <h2 class="modal-title">Add to Cart</h2>
                    <button onclick="closeQuantityModal()" class="modal-close">
                        <i data-feather="x" class="w-6 h-6"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <div class="flex items-center mb-6 p-4 bg-gray-50 rounded-lg">
                        <img src="${image}" alt="${productName}" class="product-image w-20 h-20 mr-4">
                        <div>
                            <h3 class="font-semibold text-gray-800 text-lg mb-2">${productName}</h3>
                            <p class="product-price">₱${typeof price === 'number' ? price.toFixed(2) : price}</p>
                        </div>
                    </div>
                    
                    <div class="mb-6">
                        <label class="block text-sm font-medium text-gray-700 mb-3">Quantity</label>
                        <div class="quantity-selector">
                            <button onclick="decreaseModalQuantity()" class="quantity-button">
                                <i data-feather="minus" class="w-4 h-4"></i>
                            </button>
                            <input id="modalQuantity" type="number" value="1" min="1" max="99" class="quantity-input">
                            <button onclick="increaseModalQuantity()" class="quantity-button">
                                <i data-feather="plus" class="w-4 h-4"></i>
                            </button>
                        </div>
                    </div>
                </div>
                
                <div class="modal-footer">
                    <button onclick="closeQuantityModal()" class="modal-button modal-button-secondary">
                        Cancel
                    </button>
                    <button onclick="addToCartFromQuantityModal('${productName}', ${price}, '${image}', '${productId}')" class="modal-button modal-button-primary">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    feather.replace();
    document.body.style.overflow = 'hidden';
    
    // Mobile-specific modal handling
    const modal = document.getElementById('quantityModal');
    if (modal) {
        // Prevent scrolling on mobile
        modal.addEventListener('touchmove', function(e) {
            e.preventDefault();
        }, { passive: false });
        
        // Handle modal backdrop clicks on mobile
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeQuantityModal();
            }
        });
        
        // Ensure proper z-index on mobile
        modal.style.zIndex = '10000';
    }
    
    // Trigger show animation immediately after DOM insertion
    requestAnimationFrame(() => {
        const modal = document.getElementById('quantityModal');
        if (modal) {
            const container = modal.querySelector('.modal-container');
            if (container) {
                container.classList.add('show');
            }
        }
    });
}

// Quantity modal functions
function increaseModalQuantity() {
    const input = document.getElementById('modalQuantity');
    const currentValue = parseInt(input.value) || 1;
    if (currentValue < 99) {
        input.value = currentValue + 1;
    }
}

function decreaseModalQuantity() {
    const input = document.getElementById('modalQuantity');
    const currentValue = parseInt(input.value) || 1;
    if (currentValue > 1) {
        input.value = currentValue - 1;
    }
}

function closeQuantityModal() {
    const modal = document.getElementById('quantityModal');
    if (modal) {
        modal.remove();
    }
    document.body.style.overflow = 'auto';
}

function addToCartFromQuantityModal(productName, price, image, productId) {
    const quantity = parseInt(document.getElementById('modalQuantity').value) || 1;
    
    // Add items to cart based on quantity
    for (let i = 0; i < quantity; i++) {
        cart.addItem(productName, price, image, productId);
    }
    
    closeQuantityModal();
    
    // Show success notification with options
    showAddToCartSuccess(productName, quantity);
}

// Show success notification with continue shopping or go to cart options
function showAddToCartSuccess(productName, quantity) {
    // Remove ALL existing notifications
    const existingNotifications = document.querySelectorAll('#cartSuccessNotification');
    existingNotifications.forEach(notification => {
        notification.remove();
    });
    
    // Clear any existing timeouts
    if (window.notificationTimeout) {
        clearTimeout(window.notificationTimeout);
    }
    
    const notificationHTML = `
        <div id="cartSuccessNotification" class="modal-overlay">
            <div class="modal-container success-modal-container max-w-md">
                <div class="modal-body text-center">
                    <div class="flex justify-center mb-4">
                        <div class="bg-white bg-opacity-20 rounded-full p-3">
                            <i data-feather="check-circle" class="w-8 h-8 text-white"></i>
                        </div>
                    </div>
                    <h3 class="text-xl font-bold mb-2 text-white">Successfully Added!</h3>
                    <p class="text-purple-100 mb-4">${quantity}x ${productName}</p>
                </div>
                <div class="modal-footer justify-center">
                    <button onclick="closeSuccessNotification()" class="modal-button modal-button-secondary bg-white bg-opacity-20 hover:bg-opacity-30 text-white backdrop-blur-sm">
                        Continue Shopping
                    </button>
                    <button onclick="closeSuccessNotification(); cart.showCartModal();" class="modal-button modal-button-primary bg-white text-purple-600 hover:bg-gray-100">
                        View Cart
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', notificationHTML);
    feather.replace();
    
    // Animate in using requestAnimationFrame for better timing
    requestAnimationFrame(() => {
        const notification = document.getElementById('cartSuccessNotification');
        if (notification) {
            const container = notification.querySelector('.success-modal-container');
            if (container) {
                container.classList.add('show');
            }
        }
    });
    
    // Auto hide after 5 seconds
    window.notificationTimeout = setTimeout(() => {
        closeSuccessNotification();
    }, 5000);
}

function closeSuccessNotification() {
    // Clear timeout if exists
    if (window.notificationTimeout) {
        clearTimeout(window.notificationTimeout);
        window.notificationTimeout = null;
    }
    
    const notification = document.getElementById('cartSuccessNotification');
    if (notification) {
        notification.style.transform = 'translate(-50%, -50%) scale(0.8)';
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification && notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }
}

// Product Detail Functions
// Change main product image
function changeImage(src) {
    document.getElementById('main-image').src = src;
    document.querySelectorAll('.image-thumbnail').forEach(el => el.classList.remove('active', 'border-amber-600'));
    event.currentTarget.classList.add('active', 'border-amber-600');
}

// Select product options
function selectOption(element) {
    const optionType = element.getAttribute('data-option');
    // Remove active class from all options of the same type
    document.querySelectorAll(`[data-option="${optionType}"]`).forEach(el => {
        el.classList.remove('active', 'border-amber-600', 'bg-amber-50');
    });
    // Add active class to selected option
    element.classList.add('active', 'border-amber-600', 'bg-amber-50');
}

// Update quantity
function updateQuantity(change) {
    const quantityInput = document.getElementById('quantity-input');
    if (quantityInput) {
        const currentValue = parseInt(quantityInput.value) || 1;
        const newValue = Math.max(1, currentValue + change);
        quantityInput.value = newValue;
    }
}

// Add product to cart with all selected options
function addProductToCart() {
    const productContainer = document.querySelector('[data-product-id]');
    if (!productContainer) return;
    
    // Get basic product info
    const productId = productContainer.getAttribute('data-product-id');
    const productName = productContainer.getAttribute('data-product-name');
    const productPrice = parseFloat(productContainer.getAttribute('data-product-price'));
    const productImage = productContainer.getAttribute('data-product-image');
    
    // Get selected options
    const selectedColor = document.querySelector('[data-option="color"].active')?.getAttribute('data-value') || 'Default';
    const selectedWeight = document.querySelector('[data-option="weight"].active')?.getAttribute('data-value') || 'Default';
    const quantity = parseInt(document.getElementById('quantity-input')?.value) || 1;
    
    // Create detailed product name with options
    const detailedProductName = `${productName} - ${selectedColor}, ${selectedWeight}`;
    
    // Add to cart multiple times based on quantity
    for (let i = 0; i < quantity; i++) {
        cart.addItem(detailedProductName, productPrice, productImage, productId);
    }
    
    // Show cart modal
    // Removed auto cart modal show
}

// Product Details Modal Function
function showProductDetails(productId, productName, productPrice, productImage, productDescription, productCategory) {
    // Create modal HTML
    const modalHTML = `
        <div id="productDetailsModal" class="modal-overlay">
            <div class="modal-container product-modal-container max-w-2xl max-h-[90vh] overflow-y-auto">
                <div class="modal-header">
                    <h2 class="modal-title">${productName}</h2>
                    <button onclick="closeProductDetails()" class="modal-close">
                        <i data-feather="x" class="w-6 h-6"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="aspect-square overflow-hidden rounded-lg">
                            <img src="${productImage}" alt="${productName}" class="product-image w-full h-full object-contain">
                        </div>
                        
                        <div>
                            <div class="mb-4">
                                <span class="inline-block bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded">${productCategory}</span>
                            </div>
                            
                            <p class="text-gray-600 mb-4">${productDescription}</p>
                            
                            <div class="mb-6">
                                <span class="product-price text-3xl">₱${productPrice.toLocaleString()}</span>
                            </div>
                            
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                                <div class="quantity-selector">
                                    <button onclick="decreaseQuantity()" class="quantity-button">
                                        <i data-feather="minus" class="w-4 h-4"></i>
                                    </button>
                                    <input type="number" id="modal-quantity" value="1" min="1" class="quantity-input">
                                    <button onclick="increaseQuantity()" class="quantity-button">
                                        <i data-feather="plus" class="w-4 h-4"></i>
                                    </button>
                                </div>
                            </div>
                            
                            <button onclick="addToCartFromModal(${productId}, '${productName}', ${productPrice}, '${productImage}')" 
                                    class="modal-button modal-button-primary w-full">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Initialize feather icons for the modal
    feather.replace();
    
    // Add show class to make modal visible
    setTimeout(() => {
        const modalContainer = document.querySelector('#productDetailsModal .modal-container');
        if (modalContainer) {
            modalContainer.classList.add('show');
        }
    }, 10);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeProductDetails() {
    const modal = document.getElementById('productDetailsModal');
    if (modal) {
        const modalContainer = modal.querySelector('.modal-container');
        if (modalContainer) {
            modalContainer.classList.remove('show');
            setTimeout(() => {
                modal.remove();
                document.body.style.overflow = 'auto';
            }, 300);
        } else {
            modal.remove();
            document.body.style.overflow = 'auto';
        }
    }
}

function increaseQuantity() {
    const quantityInput = document.getElementById('modal-quantity');
    quantityInput.value = parseInt(quantityInput.value) + 1;
}

function decreaseQuantity() {
    const quantityInput = document.getElementById('modal-quantity');
    if (parseInt(quantityInput.value) > 1) {
        quantityInput.value = parseInt(quantityInput.value) - 1;
    }
}

function addToCartFromModal(productId, productName, productPrice, productImage) {
    const quantity = parseInt(document.getElementById('modal-quantity').value) || 1;
    
    // Add to cart multiple times based on quantity
    for (let i = 0; i < quantity; i++) {
        cart.addItem(productName, productPrice, productImage, productId);
    }
    
    // Close modal and show success notification
    closeProductDetails();
    showAddToCartSuccess(productName, quantity);
}

// Modal functions for notifications
function showNotificationModal(title, message) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('notification-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'notification-modal';
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] hidden';
        modal.innerHTML = `
            <div class="bg-white rounded-lg p-6 max-w-sm w-full mx-4 transform transition-all duration-300 scale-95">
                <div class="flex items-center justify-between mb-4">
                    <h3 id="notification-modal-title" class="text-lg font-semibold text-gray-900">Notification</h3>
                    <button onclick="closeNotificationModal()" class="text-gray-400 hover:text-gray-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                <div class="mb-6">
                    <p id="notification-modal-message" class="text-gray-600"></p>
                </div>
                <div class="flex justify-end">
                    <button onclick="closeNotificationModal()" class="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors">
                        OK
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    document.getElementById('notification-modal-title').textContent = title;
    document.getElementById('notification-modal-message').textContent = message;
    modal.classList.remove('hidden');
    modal.querySelector('.bg-white').classList.remove('scale-95');
    modal.querySelector('.bg-white').classList.add('scale-100');
}

function closeNotificationModal() {
    const modal = document.getElementById('notification-modal');
    if (modal) {
        modal.querySelector('.bg-white').classList.remove('scale-100');
        modal.querySelector('.bg-white').classList.add('scale-95');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 150);
    }
}

// Checkout Functions
function proceedToCheckout() {
    if (cart.items.length === 0) {
        showNotificationModal('Empty Cart', 'Your cart is empty! Please add some items before checkout.');
        return;
    }
    
    // Close cart modal
    cart.hideCartModal();
    
    // Show checkout form modal
    showCheckoutForm();
}

function showCheckoutForm() {
    const modalHTML = `
        <div id="checkoutFormModal" class="modal-overlay">
            <div class="modal-container max-w-2xl max-h-[90vh] overflow-y-auto">
                <div class="modal-header">
                    <h2 class="modal-title">Checkout</h2>
                    <button onclick="closeCheckoutForm()" class="modal-close">
                        <i data-feather="x" class="w-6 h-6"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <form id="checkoutForm" class="space-y-6">
                        <!-- Order Summary -->
                        <div class="bg-gray-50 rounded-lg p-4">
                            <h3 class="font-semibold mb-3">Order Summary</h3>
                            <div id="checkoutOrderItems" class="space-y-2 mb-3">
                                ${cart.items.map(item => `
                                    <div class="flex justify-between text-sm">
                                        <span>${item.name}</span>
                                        <span>₱${item.price.toLocaleString()}</span>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="border-t pt-2">
                                <div class="flex justify-between font-semibold">
                                    <span>Total: </span>
                                    <span>₱${cart.getTotalPrice().toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Customer Information -->
                        <div>
                            <h3 class="font-semibold mb-3">Customer Information</h3>
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                                    <input type="text" name="firstName" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                                    <input type="text" name="lastName" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500">
                                </div>
                            </div>
                            <div class="mt-4">
                                <label class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                                <input type="email" name="email" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500">
                            </div>
                            <div class="mt-4">
                                <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                                <input type="tel" name="phone" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500">
                            </div>
                        </div>
                        
                        <!-- Shipping Address -->
                        <div>
                            <h3 class="font-semibold mb-3">Shipping Address</h3>
                            <div class="space-y-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Address Line 1 *</label>
                                    <input type="text" name="address1" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Address Line 2</label>
                                    <input type="text" name="address2" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500">
                                </div>
                                <div class="grid grid-cols-2 gap-4">
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">City *</label>
                                        <input type="text" name="city" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500">
                                    </div>
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Postal Code *</label>
                                        <input type="text" name="postalCode" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500">
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Payment Method -->
                        <div>
                            <h3 class="font-semibold mb-3">Payment Method</h3>
                            <div class="space-y-2">
                                <label class="payment-method-label">
                                    <input type="radio" name="payment" value="cod" checked>
                                    <span>Cash on Delivery (COD)</span>
                                </label>
                                <label class="payment-method-label">
                                    <input type="radio" name="payment" value="gcash">
                                    <span>GCash</span>
                                </label>
                                <label class="payment-method-label">
                                    <input type="radio" name="payment" value="bank">
                                    <span>Bank Transfer</span>
                                </label>
                            </div>
                        </div>
                    </form>
                </div>
                
                <div class="modal-footer">
                    <button onclick="closeCheckoutForm()" class="modal-button modal-button-secondary">
                        Cancel
                    </button>
                    <button onclick="processCheckout()" class="modal-button modal-button-primary">
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Initialize feather icons for the modal
    feather.replace();
    
    // Add show class to make modal visible
    setTimeout(() => {
        const modalContainer = document.querySelector('#checkoutFormModal .modal-container');
        if (modalContainer) {
            modalContainer.classList.add('show');
        }
    }, 10);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeCheckoutForm() {
    const modal = document.getElementById('checkoutFormModal');
    if (modal) {
        const modalContainer = modal.querySelector('.modal-container');
        if (modalContainer) {
            modalContainer.classList.remove('show');
            setTimeout(() => {
                modal.remove();
                document.body.style.overflow = 'auto';
            }, 300);
        } else {
            modal.remove();
            document.body.style.overflow = 'auto';
        }
    }
}

function processCheckout() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!isLoggedIn) {
        showNotificationModal('Login Required', 'Please sign in or create an account to place your order.');
        setTimeout(() => {
            closeNotificationModal();
            toggleLoginModal();
        }, 2000);
        return;
    }
    
    const form = document.getElementById('checkoutForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Close checkout form
    closeCheckoutForm();
    
    // Show success modal
    showCheckoutSuccess();
    
    // Clear cart after successful checkout
    setTimeout(() => {
        cart.clearCart();
    }, 2000);
}

function showCheckoutSuccess() {
    const modalHTML = `
        <div id="checkoutSuccessModal" class="modal-overlay">
            <div class="modal-container max-w-md">
                <div class="modal-body text-center">
                    <div class="mb-6">
                        <div class="w-20 h-20 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                            <i data-feather="check-circle" class="w-12 h-12 text-green-600"></i>
                        </div>
                        <h2 class="modal-title mb-2">Order Successful!</h2>
                        <p class="text-gray-600">Thank you for your purchase. Your order has been successfully placed.</p>
                    </div>
                    
                    <div class="bg-gray-50 rounded-lg p-4 mb-6">
                        <p class="text-sm text-gray-600 mb-2">Order Details:</p>
                        <p class="font-semibold text-gray-800">Total: ₱${cart.getTotalPrice().toLocaleString()}</p>
                        <p class="text-sm text-gray-500 mt-1">${cart.items.length} item(s) ordered</p>
                    </div>
                </div>
                
                <div class="modal-footer">
                    <button onclick="closeCheckoutSuccess()" class="modal-button modal-button-primary w-full">
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Initialize feather icons for the modal
    feather.replace();
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeCheckoutSuccess() {
    const modal = document.getElementById('checkoutSuccessModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

// Blog Search and Filter Functions
function performSearch() {
    const searchInput = document.getElementById('mainBlogSearch');
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (!searchTerm) {
        showAllContent();
        return;
    }
    
    // Get all blog posts
    const blogPosts = document.querySelectorAll('.blog-post, .blog-card');
    
    // Filter blog posts only
    filterBlogPosts(blogPosts, searchTerm);
}

function filterBlogPosts(posts, searchTerm) {
    posts.forEach(post => {
        const title = post.querySelector('h2, h3')?.textContent.toLowerCase() || '';
        const content = post.querySelector('p')?.textContent.toLowerCase() || '';
        const author = post.querySelector('.text-xs')?.textContent.toLowerCase() || '';
        
        const matches = title.includes(searchTerm) || 
                       content.includes(searchTerm) || 
                       author.includes(searchTerm);
        
        post.style.display = matches ? 'block' : 'none';
    });
}

function filterProducts(products, searchTerm) {
    products.forEach(product => {
        const title = product.querySelector('h3, .product-title')?.textContent.toLowerCase() || '';
        const description = product.querySelector('p, .product-description')?.textContent.toLowerCase() || '';
        const category = product.dataset.category?.toLowerCase() || '';
        
        const matches = title.includes(searchTerm) || 
                       description.includes(searchTerm) || 
                       category.includes(searchTerm);
        
        product.style.display = matches ? 'block' : 'none';
    });
}

function hideElements(elements) {
    elements.forEach(element => {
        element.style.display = 'none';
    });
}

function showAllContent() {
    const allContent = document.querySelectorAll('.blog-post, .blog-card, .product-card');
    allContent.forEach(element => {
        element.style.display = 'block';
    });
    
    // Update active filter button
    updateFilterButtons('all');
}

function filterContent(type) {
    const blogPosts = document.querySelectorAll('.blog-post, .blog-card');
    const productCards = document.querySelectorAll('.product-card');
    
    if (type === 'posts') {
        blogPosts.forEach(post => post.style.display = 'block');
        hideElements(productCards);
    } else if (type === 'products') {
        productCards.forEach(product => product.style.display = 'block');
        hideElements(blogPosts);
        
        // If we're on blog page, redirect to shop
        if (window.location.pathname.includes('blog.html')) {
            window.location.href = 'shop.html';
            return;
        }
    }
    
    updateFilterButtons(type);
}

function updateFilterButtons(activeType) {
    const filterButtons = document.querySelectorAll('[onclick^="showAllContent"], [onclick^="filterContent"]');
    
    filterButtons.forEach(button => {
        button.classList.remove('bg-amber-50', 'text-amber-700', 'font-medium');
        button.classList.add('hover:bg-gray-50', 'text-gray-700');
    });
    
    // Highlight active button
    let activeButton;
    if (activeType === 'all') {
        activeButton = document.querySelector('[onclick="showAllContent()"]');
    } else if (activeType === 'posts') {
        activeButton = document.querySelector('[onclick="filterContent(\'posts\')"]');
    } else if (activeType === 'products') {
        activeButton = document.querySelector('[onclick="filterContent(\'products\')"]');
    }
    
    if (activeButton) {
        activeButton.classList.remove('hover:bg-gray-50', 'text-gray-700');
        activeButton.classList.add('bg-amber-50', 'text-amber-700', 'font-medium');
    }
}

// Enhanced search functionality for Enter key
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('mainBlogSearch');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Real-time search as user types (with debounce)
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                if (this.value.length >= 2 || this.value.length === 0) {
                    performSearch();
                }
            }, 300);
        });
    }
});