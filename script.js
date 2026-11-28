/* ==========================================================================
   LE CERISIER - CHERRY SWEETS & WINE BISTRO JAVASCRIPT
   Exclusive Sweets Menu (Cupcakes, Cakes, Tartlets, Desserts & Sweet Drinks)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize All Interactive Modules
    initNavigation();
    initMenu();
    initReservations();
    initReviews();
    initLocationMap();
    initNewsletter();
});

/* ==========================================================================
   1. NAVIGATION & SCROLL HANDLERS
   ========================================================================== */
function initNavigation() {
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('backToTopBtn');

    // Sticky Header & Back to Top visibility
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }

        // Active link highlighting based on scroll position
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Mobile Navigation Toggle
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('open')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close mobile nav when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            const icon = mobileToggle.querySelector('i');
            if (icon) icon.className = 'fa-solid fa-bars';
        });
    });

    // Back to top button action
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ==========================================================================
   2. SWEETS MENU & CONFECTIONERY MODULE
   ========================================================================== */
const MENU_DATA = [
    {
        id: 1,
        title: "Red Velvet Cherry Cupcake",
        category: "cupcakes",
        price: "$6.50",
        description: "Moist red velvet cocoa sponge topped with swirl of silky cream cheese frosting, red chocolate curls, and a Luxardo dark cherry.",
        image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=600&q=80",
        badge: "Bestseller",
        dietary: ["signature"]
    },
    {
        id: 2,
        title: "Dark Chocolate Wine Cupcake",
        category: "cupcakes",
        price: "$7.00",
        description: "Decadent 70% dark cocoa cupcake infused with vintage red wine reduction, topped with rich chocolate ganache and cherry dusting.",
        image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=600&q=80",
        badge: "Chef's Special",
        dietary: ["signature"]
    },
    {
        id: 3,
        title: "Cherry Blossom Vanilla Cupcake",
        category: "cupcakes",
        price: "$6.00",
        description: "Fluffy Madagascar vanilla bean sponge filled with sweet rainier cherry compote and topped with pink buttercream flowers.",
        image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=600&q=80",
        badge: "Fresh Batch",
        dietary: ["vegan"]
    },
    {
        id: 4,
        title: "Black Forest Cherry Gateau Slice",
        category: "cakes",
        price: "$12.50",
        description: "Layers of chocolate sponge cake infused with Kirsch cherry liquor, chantilly cream, dark tart cherries, and dark chocolate shavings.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
        badge: "Signature Cake",
        dietary: ["signature"]
    },
    {
        id: 5,
        title: "Cherry Port Wine Layer Cake",
        category: "cakes",
        price: "$14.00",
        description: "Elegant 4-layer almond cake soaked in sweet Port wine reduction with cherry mascarpone filling and wine red mirror glaze.",
        image: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=600&q=80",
        badge: "Luxury Slice",
        dietary: ["signature"]
    },
    {
        id: 6,
        title: "White Chocolate Cherry Cheesecake",
        category: "cakes",
        price: "$11.00",
        description: "Creamy baked New York style cheesecake with Belgian white chocolate swirl, graham crust, and sweet cherry topping.",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80",
        badge: "Decadent",
        dietary: ["gluten-free"]
    },
    {
        id: 7,
        title: "French Cherry & Almond Tartlet",
        category: "pastries",
        price: "$8.50",
        description: "Crisp butter pastry shell filled with rich frangipane almond cream, fresh glazed cherries, and toasted sliced almonds.",
        image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80",
        badge: "Artisan Pastry",
        dietary: ["signature"]
    },
    {
        id: 8,
        title: "Cherry Almond Macaron Box (Set of 6)",
        category: "pastries",
        price: "$18.00",
        description: "Delicate French almond macaron shells filled with sour cherry buttercream, dark chocolate ganache, and cherry jam.",
        image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=600&q=80",
        badge: "Gift Box",
        dietary: ["gluten-free"]
    },
    {
        id: 9,
        title: "Warm Cherry Chocolate Soufflé",
        category: "desserts",
        price: "$15.00",
        description: "Piping hot Valrhona cocoa soufflé with a molten wild cherry center, served with a scoop of vanilla bean gelato.",
        image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&w=600&q=80",
        badge: "Warm Delight",
        dietary: ["signature"]
    },
    {
        id: 10,
        title: "Vanilla Bean & Cherry Panna Cotta",
        category: "desserts",
        price: "$10.50",
        description: "Silky smooth Italian cream panna cotta infused with Tahiti vanilla beans and topped with a glossy cherry compote reduction.",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80",
        badge: "Gluten-Free",
        dietary: ["gluten-free"]
    },
    {
        id: 11,
        title: "Sweet Cherry Port Dessert Wine",
        category: "drinks",
        price: "$14.00 / Glass",
        description: "Rich, sweet vintage Port wine with natural aromas of dark cherries, ripe plum, cinnamon spice, and chocolate notes.",
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80",
        badge: "Sommelier Pick",
        dietary: ["signature", "vegan"]
    },
    {
        id: 12,
        title: "Cherry Velvet Cream Shake",
        category: "drinks",
        price: "$9.50",
        description: "Hand-spun sweet cherry ice cream milkshake topped with whipped cream, dark cocoa dust, and twin maraschino cherries.",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
        badge: "Sweet Drink",
        dietary: ["vegan"]
    }
];

let activeCategory = 'all';
let activeDiet = 'all';
let searchQuery = '';

function initMenu() {
    const menuGrid = document.getElementById('menuGrid');
    const menuSearch = document.getElementById('menuSearch');
    const clearSearch = document.getElementById('clearSearch');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const dietBtns = document.querySelectorAll('.diet-btn');
    const resetFiltersBtn = document.getElementById('resetMenuFilters');

    // Initial render
    renderMenuItems();

    // Category Button Listener
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.dataset.category;
            renderMenuItems();
        });
    });

    // Dietary Filter Listener
    dietBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            dietBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeDiet = btn.dataset.diet;
            renderMenuItems();
        });
    });

    // Live Search Listener
    menuSearch.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        if (searchQuery.length > 0) {
            clearSearch.style.display = 'block';
        } else {
            clearSearch.style.display = 'none';
        }
        renderMenuItems();
    });

    clearSearch.addEventListener('click', () => {
        menuSearch.value = '';
        searchQuery = '';
        clearSearch.style.display = 'none';
        renderMenuItems();
    });

    resetFiltersBtn.addEventListener('click', () => {
        activeCategory = 'all';
        activeDiet = 'all';
        searchQuery = '';
        menuSearch.value = '';
        clearSearch.style.display = 'none';

        categoryBtns.forEach(b => b.classList.remove('active'));
        document.querySelector('.category-btn[data-category="all"]').classList.add('active');

        dietBtns.forEach(b => b.classList.remove('active'));
        document.querySelector('.diet-btn[data-diet="all"]').classList.add('active');

        renderMenuItems();
    });
}

function renderMenuItems() {
    const menuGrid = document.getElementById('menuGrid');
    const emptyState = document.getElementById('menuEmptyState');

    const filteredItems = MENU_DATA.filter(item => {
        // Category check
        const matchesCategory = (activeCategory === 'all') || (item.category === activeCategory);
        
        // Dietary check
        const matchesDiet = (activeDiet === 'all') || (item.dietary && item.dietary.includes(activeDiet));

        // Search query check
        const matchesSearch = searchQuery === '' || 
            item.title.toLowerCase().includes(searchQuery) || 
            item.description.toLowerCase().includes(searchQuery);

        return matchesCategory && matchesDiet && matchesSearch;
    });

    if (filteredItems.length === 0) {
        menuGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-card" data-category="${item.category}">
            <div class="menu-card-img-wrapper">
                <img src="${item.image}" alt="${item.title}" class="menu-card-img" loading="lazy">
                ${item.badge ? `<span class="menu-badge ${getBadgeClass(item.badge)}">${item.badge}</span>` : ''}
            </div>
            <div class="menu-card-body">
                <div class="menu-card-header">
                    <h3 class="menu-item-title">${item.title}</h3>
                    <span class="menu-item-price">${item.price}</span>
                </div>
                <p class="menu-item-desc">${item.description}</p>
                <div class="menu-card-footer">
                    <div class="diet-tags">
                        ${item.dietary.map(d => `<span class="diet-tag">${formatDietTag(d)}</span>`).join('')}
                    </div>
                    <button class="order-btn" onclick="openQuickReservation('${item.title}')">
                        <i class="fa-solid fa-calendar-plus"></i> Reserve Sweet
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getBadgeClass(badge) {
    if (badge.includes("Chef") || badge.includes("Bestseller")) return "badge-chef";
    if (badge.includes("Vegan")) return "badge-vegan";
    return "";
}

function formatDietTag(tag) {
    if (tag === 'vegan') return '🌱 Vegan Sweets';
    if (tag === 'gluten-free') return '🌾 Gluten Free';
    if (tag === 'signature') return '🍒 Signature Sweet';
    return tag;
}

// Global shortcut to jump to reservation form with prefilled notes
window.openQuickReservation = function(sweetName) {
    const resSection = document.getElementById('reservations');
    const notesInput = document.getElementById('resNotes');
    notesInput.value = `Dessert table reservation with order request for: ${sweetName}`;
    resSection.scrollIntoView({ behavior: 'smooth' });
};

/* ==========================================================================
   3. TABLE RESERVATIONS MODULE
   ========================================================================== */
function initReservations() {
    const form = document.getElementById('reservationForm');
    const resDateInput = document.getElementById('resDate');
    const resModal = document.getElementById('reservationModal');
    const closeResModal = document.getElementById('closeResModal');
    const confirmResModalClose = document.getElementById('confirmResModalClose');
    const modalSummary = document.getElementById('modalBookingSummary');

    // Set min date to today
    const today = new Date().toISOString().split('T')[0];
    resDateInput.min = today;
    resDateInput.value = today;

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simple Validation
        let isValid = true;
        const name = document.getElementById('resName').value.trim();
        const email = document.getElementById('resEmail').value.trim();
        const phone = document.getElementById('resPhone').value.trim();
        const guests = document.getElementById('resGuests').value;
        const date = document.getElementById('resDate').value;
        const time = document.getElementById('resTime').value;
        const seating = document.querySelector('input[name="resSeating"]:checked')?.value || 'Main Sweet Lounge';
        const notes = document.getElementById('resNotes').value.trim();

        // Validate Name
        if (!name) {
            setError('resName', 'errResName');
            isValid = false;
        } else {
            clearError('resName', 'errResName');
        }

        // Validate Email
        if (!email || !email.includes('@')) {
            setError('resEmail', 'errResEmail');
            isValid = false;
        } else {
            clearError('resEmail', 'errResEmail');
        }

        // Validate Phone
        if (!phone) {
            setError('resPhone', 'errResPhone');
            isValid = false;
        } else {
            clearError('resPhone', 'errResPhone');
        }

        if (!isValid) return;

        // Generate Booking Reference
        const bookingRef = `LC-${Math.floor(100000 + Math.random() * 900000)}`;

        // Populate Modal Summary
        modalSummary.innerHTML = `
            <div class="summary-row"><span>Booking Reference:</span> <strong>${bookingRef}</strong></div>
            <div class="summary-row"><span>Guest Name:</span> <strong>${name}</strong></div>
            <div class="summary-row"><span>Party Size:</span> <strong>${guests} Person(s)</strong></div>
            <div class="summary-row"><span>Date & Time:</span> <strong>${date} at ${time}</strong></div>
            <div class="summary-row"><span>Seating Location:</span> <strong>${seating}</strong></div>
            ${notes ? `<div class="summary-row"><span>Special Request:</span> <strong>${notes}</strong></div>` : ''}
        `;

        // Show Modal
        resModal.classList.remove('hidden');

        // Reset Form
        form.reset();
        resDateInput.value = today;
    });

    // Close Modal Event Listeners
    closeResModal.addEventListener('click', () => resModal.classList.add('hidden'));
    confirmResModalClose.addEventListener('click', () => resModal.classList.add('hidden'));
    resModal.addEventListener('click', (e) => {
        if (e.target === resModal) resModal.classList.add('hidden');
    });
}

function setError(inputId, errId) {
    const group = document.getElementById(inputId).closest('.form-group');
    if (group) group.classList.add('error');
}

function clearError(inputId, errId) {
    const group = document.getElementById(inputId).closest('.form-group');
    if (group) group.classList.remove('error');
}

/* ==========================================================================
   4. CUSTOMER REVIEWS MODULE (SWEETS FOCUSED)
   ========================================================================== */
const DEFAULT_REVIEWS = [
    {
        id: 1,
        name: "Eleanor Vance",
        rating: 5,
        date: "2 days ago",
        title: "Best Red Velvet Cherry Cupcakes in Town!",
        comment: "The deep wine red decor creates such an intimate sweet haven. The Red Velvet Cherry Cupcake and Black Forest Gateau were divine!",
        verified: true
    },
    {
        id: 2,
        name: "Julian Sterling",
        rating: 5,
        date: "1 week ago",
        title: "Amazing Birthday Cake & Port Wine Pairing",
        comment: "Ordered the Cherry Port Wine Layer Cake for my wife's birthday. It was gorgeous and delicious, paired with sweet dessert wine!",
        verified: true
    },
    {
        id: 3,
        name: "Claire & Thomas",
        rating: 5,
        date: "2 weeks ago",
        title: "Heavenly French Cherry Tartlets!",
        comment: "The butter crust on the French Cherry Tartlet is so flaky and sweet. We also loved the Cherry Blossom Vanilla cupcakes!",
        verified: true
    },
    {
        id: 4,
        name: "Marcus Brody",
        rating: 4,
        date: "3 weeks ago",
        title: "Delicious Sweets & Cozy Ambiance",
        comment: "Great experience overall! Loved the warm chocolate soufflé and the cherry velvet cream shake. Highly recommended!",
        verified: true
    }
];

let currentReviews = [];
let activeReviewFilter = 'all';

function initReviews() {
    // Force refresh default reviews for sweet theme update
    localStorage.removeItem('le_cerisier_reviews');
    currentReviews = DEFAULT_REVIEWS;
    localStorage.setItem('le_cerisier_reviews', JSON.stringify(currentReviews));

    renderReviews();

    // Review Star Filter Buttons
    const filterBtns = document.querySelectorAll('.review-filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeReviewFilter = btn.dataset.rating;
            renderReviews();
        });
    });

    // Review Modal Handlers
    const openBtn = document.getElementById('openReviewModalBtn');
    const reviewModal = document.getElementById('reviewModal');
    const closeBtn = document.getElementById('closeRevModal');
    const addForm = document.getElementById('addReviewForm');

    openBtn.addEventListener('click', () => reviewModal.classList.remove('hidden'));
    closeBtn.addEventListener('click', () => reviewModal.classList.add('hidden'));
    reviewModal.addEventListener('click', (e) => {
        if (e.target === reviewModal) reviewModal.classList.add('hidden');
    });

    // Interactive Star Picker
    let selectedRating = 5;
    const starPicks = document.querySelectorAll('.star-pick');
    const pickerLabel = document.getElementById('ratingPickerLabel');

    const ratingTexts = {
        1: "1 Star (Poor)",
        2: "2 Stars (Fair)",
        3: "3 Stars (Good)",
        4: "4 Stars (Very Good)",
        5: "5 Stars (Exceptional)"
    };

    starPicks.forEach(star => {
        star.addEventListener('click', () => {
            selectedRating = parseInt(star.dataset.value);
            starPicks.forEach((s, idx) => {
                if (idx < selectedRating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
            pickerLabel.textContent = ratingTexts[selectedRating];
        });
    });

    // Submit New Review Form
    addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('revName').value.trim();
        const title = document.getElementById('revTitle').value.trim();
        const comment = document.getElementById('revComment').value.trim();

        if (!name || !title || !comment) return;

        const newReview = {
            id: Date.now(),
            name: name,
            rating: selectedRating,
            date: "Just now",
            title: title,
            comment: comment,
            verified: true
        };

        currentReviews.unshift(newReview);
        localStorage.setItem('le_cerisier_reviews', JSON.stringify(currentReviews));

        renderReviews();
        addForm.reset();
        reviewModal.classList.add('hidden');
    });
}

function renderReviews() {
    const grid = document.getElementById('reviewsGrid');
    const totalCountEl = document.getElementById('totalReviewsCount');
    const avgScoreEl = document.getElementById('avgRatingScore');

    // Filter reviews
    const filtered = currentReviews.filter(r => {
        if (activeReviewFilter === 'all') return true;
        return r.rating === parseInt(activeReviewFilter);
    });

    // Calculate Average Score
    const totalRatingSum = currentReviews.reduce((sum, r) => sum + r.rating, 0);
    const avgScore = (totalRatingSum / currentReviews.length).toFixed(1);
    
    totalCountEl.textContent = currentReviews.length;
    avgScoreEl.textContent = avgScore;

    // Render Cards
    grid.innerHTML = filtered.map(r => `
        <div class="review-card">
            <div class="review-card-header">
                <div class="reviewer-profile">
                    <div class="reviewer-avatar">${r.name.charAt(0)}</div>
                    <div class="reviewer-info">
                        <h4>${r.name}</h4>
                        ${r.verified ? '<span><i class="fa-solid fa-circle-check"></i> Verified Guest</span>' : ''}
                    </div>
                </div>
                <div class="review-date">${r.date}</div>
            </div>
            <div class="rating-stars mb-2">
                ${generateStars(r.rating)}
            </div>
            <h4 class="review-title">${r.title}</h4>
            <p class="review-body">"${r.comment}"</p>
        </div>
    `).join('');
}

function generateStars(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            html += '<i class="fa-solid fa-star gold-star"></i> ';
        } else {
            html += '<i class="fa-regular fa-star gold-star"></i> ';
        }
    }
    return html;
}

/* ==========================================================================
   5. LOCATION & LEAFLET MAP MODULE
   ========================================================================== */
function initLocationMap() {
    const mapElement = document.getElementById('restaurantMap');
    if (!mapElement || typeof L === 'undefined') return;

    const lat = 40.7250;
    const lng = -73.9980;

    const map = L.map('restaurantMap', {
        scrollWheelZoom: false
    }).setView([lat, lng], 15);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(map);

    const customIcon = L.divIcon({
        className: 'custom-map-pin',
        html: `
            <div style="
                background-color: #722F37;
                width: 42px;
                height: 42px;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 4px 15px rgba(88,17,26,0.4);
                border: 3px solid #FFFFFF;
            ">
                <i class="fa-solid fa-cookie-bite" style="
                    transform: rotate(45deg);
                    color: #FFFFFF;
                    font-size: 1.1rem;
                "></i>
            </div>
        `,
        iconSize: [42, 42],
        iconAnchor: [21, 42],
        popupAnchor: [0, -42]
    });

    const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);

    const popupContent = `
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; padding: 4px;">
            <h4 style="font-family: 'Playfair Display', serif; color: #58111A; font-size: 1.1rem; margin-bottom: 4px;">Le Cerisier Sweet Bistro</h4>
            <p style="margin: 0; font-size: 0.85rem; color: #666;">442 Cherry Blossom Ave, NY</p>
            <p style="margin-top: 6px; font-weight: bold; color: #722F37; font-size: 0.8rem;">Open Today: 11:30 AM - 10:00 PM</p>
        </div>
    `;

    marker.bindPopup(popupContent).openPopup();
}

/* ==========================================================================
   6. NEWSLETTER MODULE
   ========================================================================== */
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    const feedback = document.getElementById('newsFeedback');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('newsEmail').value;
        if (!email) return;

        feedback.textContent = "Thank you for subscribing! Check your email for your free cupcake birthday voucher.";
        feedback.classList.remove('hidden');
        form.reset();

        setTimeout(() => {
            feedback.classList.add('hidden');
        }, 5000);
    });
}
