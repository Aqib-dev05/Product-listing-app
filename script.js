     // Sample product data
        const products = [
            {
                id: 1,
                name: "iPhone 15 Pro Max",
                category: "smartphones",
                price: 1199,
                owner: "Apple Inc.",
                rating: 4.8,
                badge: "New",
                icon: "📱"
            },
            {
                id: 2,
                name: "MacBook Pro 16\"",
                category: "laptops",
                price: 2499,
                owner: "Apple Inc.",
                rating: 4.9,
                badge: "Pro",
                icon: "💻"
            },
            {
                id: 3,
                name: "AirPods Pro",
                category: "headphones",
                price: 249,
                owner: "Apple Inc.",
                rating: 4.7,
                badge: "Popular",
                icon: "🎧"
            },
            {
                id: 4,
                name: "Apple Watch Ultra",
                category: "watches",
                price: 799,
                owner: "Apple Inc.",
                rating: 4.8,
                badge: "Sport",
                icon: "⌚"
            },
            {
                id: 5,
                name: "iPad Pro 12.9\"",
                category: "tablets",
                price: 1099,
                owner: "Apple Inc.",
                rating: 4.6,
                badge: "Creative",
                icon: "📱"
            },
            {
                id: 6,
                name: "Samsung Galaxy S24",
                category: "smartphones",
                price: 999,
                owner: "Samsung",
                rating: 4.5,
                badge: "Android",
                icon: "📱"
            },
            {
                id: 7,
                name: "Dell XPS 13",
                category: "laptops",
                price: 1299,
                owner: "Dell Technologies",
                rating: 4.4,
                badge: "Business",
                icon: "💻"
            },
            {
                id: 8,
                name: "Sony WH-1000XM5",
                category: "headphones",
                price: 399,
                owner: "Sony",
                rating: 4.8,
                badge: "Noise-Cancel",
                icon: "🎧"
            },
            {
                id: 9,
                name: "Galaxy Watch 6",
                category: "watches",
                price: 329,
                owner: "Samsung",
                rating: 4.3,
                badge: "Fitness",
                icon: "⌚"
            },
            {
                id: 10,
                name: "Surface Pro 9",
                category: "tablets",
                price: 999,
                owner: "Microsoft",
                rating: 4.5,
                badge: "2-in-1",
                icon: "📱"
            },
            {
                id: 11,
                name: "Google Pixel 8",
                category: "smartphones",
                price: 699,
                owner: "Google",
                rating: 4.6,
                badge: "AI-Powered",
                icon: "📱"
            },
            {
                id: 12,
                name: "HP Spectre x360",
                category: "laptops",
                price: 1199,
                owner: "HP Inc.",
                rating: 4.3,
                badge: "Convertible",
                icon: "💻"
            },
            {
                id: 13,
                name: "Bose QuietComfort",
                category: "headphones",
                price: 329,
                owner: "Bose",
                rating: 4.7,
                badge: "Premium",
                icon: "🎧"
            },
            {
                id: 14,
                name: "Garmin Fenix 7",
                category: "watches",
                price: 699,
                owner: "Garmin",
                rating: 4.9,
                badge: "Outdoor",
                icon: "⌚"
            },
            {
                id: 15,
                name: "iPad Air",
                category: "tablets",
                price: 599,
                owner: "Apple Inc.",
                rating: 4.5,
                badge: "Versatile",
                icon: "📱"
            },
            {
                id: 16,
                name: "OnePlus 12",
                category: "smartphones",
                price: 799,
                owner: "OnePlus",
                rating: 4.4,
                badge: "Fast Charge",
                icon: "📱"
            },
            {
                id: 17,
                name: "ASUS ROG Strix",
                category: "laptops",
                price: 1899,
                owner: "ASUS",
                rating: 4.6,
                badge: "Gaming",
                icon: "💻"
            },
            {
                id: 18,
                name: "Sennheiser HD 800S",
                category: "headphones",
                price: 1699,
                owner: "Sennheiser",
                rating: 4.9,
                badge: "Audiophile",
                icon: "🎧"
            },
            {
                id: 19,
                name: "Fitbit Versa 4",
                category: "watches",
                price: 229,
                owner: "Fitbit",
                rating: 4.2,
                badge: "Health",
                icon: "⌚"
            },
            {
                id: 20,
                name: "Samsung Galaxy Tab",
                category: "tablets",
                price: 449,
                owner: "Samsung",
                rating: 4.3,
                badge: "Family",
                icon: "📱"
            },
            {
                id: 21,
                name: "Xiaomi 14 Ultra",
                category: "smartphones",
                price: 899,
                owner: "Xiaomi",
                rating: 4.5,
                badge: "Camera Pro",
                icon: "📱"
            },
            {
                id: 22,
                name: "Lenovo ThinkPad X1",
                category: "laptops",
                price: 1599,
                owner: "Lenovo",
                rating: 4.7,
                badge: "Enterprise",
                icon: "💻"
            },
            {
                id: 23,
                name: "Beats Studio Pro",
                category: "headphones",
                price: 349,
                owner: "Beats by Dre",
                rating: 4.4,
                badge: "Studio",
                icon: "🎧"
            },
            {
                id: 24,
                name: "Apple Watch SE",
                category: "watches",
                price: 249,
                owner: "Apple Inc.",
                rating: 4.6,
                badge: "Essential",
                icon: "⌚"
            }
        ];

        // State management
        let currentProductIndex = 0;
        let filteredProducts = [...products];
        let isListView = false;

        // DOM elements
        const productsGrid = document.getElementById('productsGrid');
        const searchInput = document.getElementById('searchInput');
        const categoryFilter = document.getElementById('categoryFilter');
        const priceFilter = document.getElementById('priceFilter');
        const sortFilter = document.getElementById('sortFilter');
        const gridViewBtn = document.getElementById('gridView');
        const listViewBtn = document.getElementById('listView');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const currentProduct = document.getElementById('currentProduct');
        const totalProducts = document.getElementById('totalProducts');
        const visibleProducts = document.getElementById('visibleProducts');
        const loadingState = document.getElementById('loadingState');
        const noProductsState = document.getElementById('noProductsState');

        // Initialize the application
        function init() {
            renderProducts();
            updateStats();
            updateNavigation();
            setupEventListeners();
        }

        // Event listeners
        function setupEventListeners() {
            searchInput.addEventListener('input', debounce(handleSearch, 300));
            categoryFilter.addEventListener('change', applyFilters);
            priceFilter.addEventListener('change', applyFilters);
            sortFilter.addEventListener('change', applyFilters);
            
            gridViewBtn.addEventListener('click', () => setView('grid'));
            listViewBtn.addEventListener('click', () => setView('list'));
            
            prevBtn.addEventListener('click', previousProduct);
            nextBtn.addEventListener('click', nextProduct);
        }

        // Debounce function for search
        function debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        }

        // Search functionality
        function handleSearch() {
            applyFilters();
        }

        // Filter and sort products
        function applyFilters() {
            showLoading();
            
            setTimeout(() => {
                let filtered = [...products];

                // Search filter
                const searchTerm = searchInput.value.toLowerCase();
                if (searchTerm) {
                    filtered = filtered.filter(product =>
                        product.name.toLowerCase().includes(searchTerm) ||
                        product.owner.toLowerCase().includes(searchTerm) ||
                        product.category.toLowerCase().includes(searchTerm)
                    );
                }

                // Category filter
                const categoryValue = categoryFilter.value;
                if (categoryValue) {
                    filtered = filtered.filter(product => product.category === categoryValue);
                }

                // Price filter
                const priceValue = priceFilter.value;
                if (priceValue) {
                    if (priceValue === '2000+') {
                        filtered = filtered.filter(product => product.price >= 2000);
                    } else {
                        const [min, max] = priceValue.split('-').map(p => parseInt(p));
                        filtered = filtered.filter(product => product.price >= min && product.price <= max);
                    }
                }

                // Sort products
                const sortValue = sortFilter.value;
                switch (sortValue) {
                    case 'price-low':
                        filtered.sort((a, b) => a.price - b.price);
                        break;
                    case 'price-high':
                        filtered.sort((a, b) => b.price - a.price);
                        break;
                    case 'rating':
                        filtered.sort((a, b) => b.rating - a.rating);
                        break;
                    default:
                        filtered.sort((a, b) => a.name.localeCompare(b.name));
                }

                filteredProducts = filtered;
                currentProductIndex = 0;
                renderProducts();
                updateStats();
                updateNavigation();
                hideLoading();
            }, 500);
        }

        // View toggle functions
        function setView(view) {
            isListView = view === 'list';
            
            if (isListView) {
                productsGrid.classList.add('list-view');
                listViewBtn.classList.add('active');
                gridViewBtn.classList.remove('active');
            } else {
                productsGrid.classList.remove('list-view');
                gridViewBtn.classList.add('active');
                listViewBtn.classList.remove('active');
            }
        }

        // Product navigation
        function previousProduct() {
            if (currentProductIndex > 0) {
                currentProductIndex--;
                updateNavigation();
                scrollToProduct();
            }
        }

        function nextProduct() {
            if (currentProductIndex < filteredProducts.length - 1) {
                currentProductIndex++;
                updateNavigation();
                scrollToProduct();
            }
        }

        function scrollToProduct() {
            const productCards = document.querySelectorAll('.product-card');
            if (productCards[currentProductIndex]) {
                productCards[currentProductIndex].scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
                
                // Highlight current product
                productCards.forEach((card, index) => {
                    if (index === currentProductIndex) {
                        card.style.transform = 'scale(1.02)';
                        card.style.boxShadow = '0 25px 60px rgba(102, 126, 234, 0.3)';
                    } else {
                        card.style.transform = '';
                        card.style.boxShadow = '';
                    }
                });
                
                // Reset highlight after 2 seconds
                setTimeout(() => {
                    productCards.forEach(card => {
                        card.style.transform = '';
                        card.style.boxShadow = '';
                    });
                }, 2000);
            }
        }

        function updateNavigation() {
            const total = filteredProducts.length;
            const current = total > 0 ? currentProductIndex + 1 : 0;
            
            currentProduct.textContent = `Product ${current} of ${total}`;
            
            prevBtn.disabled = currentProductIndex === 0 || total === 0;
            nextBtn.disabled = currentProductIndex === total - 1 || total === 0;
        }

        // Render products
        function renderProducts() {
            if (filteredProducts.length === 0) {
                productsGrid.style.display = 'none';
                noProductsState.style.display = 'block';
                return;
            }
            
            productsGrid.style.display = 'grid';
            noProductsState.style.display = 'none';
            
            productsGrid.innerHTML = filteredProducts.map((product, index) => `
                <div class="product-card" style="animation-delay: ${index * 0.1}s">
                    <div class="product-image">
                        <span class="product-badge">${product.badge}</span>
                        ${product.icon}
                    </div>
                    <div class="product-content">
                        <div class="product-category">${product.category}</div>
                        <h3 class="product-title">${product.name}</h3>
                        <div class="product-owner">
                            <span>🏢</span>
                            <span>by ${product.owner}</span>
                        </div>
                        <div class="product-price">${product.price.toLocaleString()}</div>
                        <div class="product-rating">
                            <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                            <span>(${product.rating})</span>
                        </div>
                        <div class="product-actions">
                            <button class="btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                            <button class="btn-secondary" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">❤️</button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Update statistics
        function updateStats() {
            totalProducts.textContent = `${products.length} Products`;
            visibleProducts.textContent = `${filteredProducts.length} Showing`;
        }

        // Loading states
        function showLoading() {
            productsGrid.style.display = 'none';
            noProductsState.style.display = 'none';
            loadingState.style.display = 'block';
        }

        function hideLoading() {
            loadingState.style.display = 'none';
        }

        // Product actions
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (product) {
                // Animate button
                const button = event.target;
                const originalText = button.textContent;
                button.textContent = 'Added! ✓';
                button.style.background = 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)';
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                }, 2000);
                
                // Show notification (you could implement a toast notification here)
                showNotification(`${product.name} added to cart!`);
            }
        }

        function toggleWishlist(productId) {
            const product = products.find(p => p.id === productId);
            const button = event.target;
            
            if (button.textContent === '❤️') {
                button.textContent = '💙';
                showNotification(`${product.name} added to wishlist!`);
            } else {
                button.textContent = '❤️';
                showNotification(`${product.name} removed from wishlist!`);
            }
        }

        function showNotification(message) {
            // Create notification element
            const notification = document.createElement('div');
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 1rem 2rem;
                border-radius: 50px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                z-index: 1000;
                animation: slideInRight 0.3s ease, slideOutRight 0.3s ease 2.5s forwards;
            `;
            
            // Add animation keyframes
            if (!document.querySelector('#notification-styles')) {
                const style = document.createElement('style');
                style.id = 'notification-styles';
                style.textContent = `
                    @keyframes slideInRight {
                        from {
                            transform: translateX(100%);
                            opacity: 0;
                        }
                        to {
                            transform: translateX(0);
                            opacity: 1;
                        }
                    }
                    @keyframes slideOutRight {
                        from {
                            transform: translateX(0);
                            opacity: 1;
                        }
                        to {
                            transform: translateX(100%);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 3000);
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    previousProduct();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    nextProduct();
                    break;
                case 'Escape':
                    searchInput.value = '';
                    categoryFilter.value = '';
                    priceFilter.value = '';
                    sortFilter.value = 'name';
                    applyFilters();
                    break;
            }
        });

        // Featured product functionality
        document.querySelector('.featured-btn').addEventListener('click', () => {
            const featuredProduct = products.find(p => p.name.includes('iPhone 15'));
            if (featuredProduct) {
                currentProductIndex = filteredProducts.findIndex(p => p.id === featuredProduct.id);
                scrollToProduct();
            }
        });

        // Auto-refresh featured deals (simulate dynamic content)
        setInterval(() => {
            const deals = [
                { name: 'iPhone 15 Pro Max', discount: '50% OFF' },
                { name: 'MacBook Pro 16"', discount: '30% OFF' },
                { name: 'AirPods Pro', discount: '40% OFF' },
                { name: 'Apple Watch Ultra', discount: '25% OFF' }
            ];
            const randomDeal = deals[Math.floor(Math.random() * deals.length)];
            document.querySelector('.featured-product h3').textContent = `🔥 Deal of the Day`;
            document.querySelector('.featured-product p').textContent = `${randomDeal.name} - ${randomDeal.discount} Limited Time Offer`;
        }, 10000); // Change every 10 seconds

        // Initialize the application
        init();