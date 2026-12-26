
// =================================
// MOBILE NAVIGATION
// =================================

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const mainNavigation = document.getElementById("mainNavigation");

    if (!menuToggle || !mainNavigation) return;

    // Open and close menu
    menuToggle.addEventListener("click", () => {

        const isOpen = mainNavigation.classList.toggle("is-open");

        menuToggle.classList.toggle("is-active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu after clicking a navigation link
    mainNavigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mainNavigation.classList.remove("is-open");
            menuToggle.classList.remove("is-active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        });

    });

});



// ================================
// HERO VIDEO
// ================================

document.addEventListener("DOMContentLoaded", () => {

    const heroVideo = document.querySelector(".hero-video");

    if (!heroVideo) return;

    heroVideo.muted = true;

    const playVideo = () => {
        heroVideo.play().catch(() => {
            // Browser may require the visitor to interact first.
        });
    };

    playVideo();

});

/* =========================================
   ELORA EDITORIAL SCROLL ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const editSection = document.querySelector(
        ".beauty-edit-section"
    );

    if (!editSection) return;

    // Activate animation styles
    editSection.classList.add("motion-ready");

    // Watch when the section enters the screen
    const editObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    editSection.classList.add("is-visible");

                    // Play the entrance animation only once
                    observer.unobserve(editSection);

                }

            });

        },
        {
            threshold: 0.18
        }
    );

    editObserver.observe(editSection);

});


// =================================
// EXPLORE OUR COLLECTIONS ANIMATION
// =================================

document.addEventListener("DOMContentLoaded", () => {

    const collectionsSection = document.querySelector(".collections-section");

    if (!collectionsSection) return;

    // Check whether the visitor prefers reduced motion
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    // Prepare the section for animation
    collectionsSection.classList.add("motion-ready");

    // Watch the section as it enters the viewport
    const collectionsObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    collectionsSection.classList.add("is-visible");

                    // Run the entrance animation only once
                    observer.unobserve(collectionsSection);

                }

            });

        },
        {
            threshold: 0.18
        }
    );

    collectionsObserver.observe(collectionsSection);

});


// ==========================================
// ÉLORA SKIN — FEATURED PRODUCTS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const productsGrid = document.getElementById("featuredProductsGrid");
    const featuredCount = document.getElementById("featuredCount");
    const filterButtons = document.querySelectorAll(".product-filter");

    if (!productsGrid) return;

    // Images are stored directly inside the assets folder.
    // Prices are reference prices in Nigerian Naira.
    // "Price to confirm" means an exact current price was not verified.

    const products = [

        {
            id: 1,
            name: "Niacinamide 10% + Zinc 1%",
            brand: "The Ordinary",
            category: "face",
            type: "Serum",
            image: "assets/one.jpg",
            price: 9000
        },
        {
            id: 2,
            name: "Hydrating Cleanser",
            brand: "CeraVe",
            category: "face",
            type: "Cleanser",
            image: "assets/two.jpg",
            price: 30000
        },
        {
            id: 3,
            name: "Anthelios UVMune 400 SPF50+",
            brand: "La Roche-Posay",
            category: "face",
            type: "Sunscreen",
            image: "assets/three.jpg",
            price: 27700
        },
        {
            id: 4,
            name: "Advanced Snail 96 Mucin Essence",
            brand: "COSRX",
            category: "face",
            type: "Essence",
            image: "assets/four.jpg",
            price: 34000
        },
        {
            id: 5,
            name: "Hyaluronic Acid 2% + B5",
            brand: "The Ordinary",
            category: "face",
            type: "Hydrating Serum",
            image: "assets/five.jpg",
            price: 21000
        },
        {
            id: 6,
            name: "Resurfacing Retinol Serum",
            brand: "CeraVe",
            category: "face",
            type: "Serum",
            image: "assets/six.jpg",
            price: 26500
        },
        {
            id: 7,
            name: "Hydro Boost Water Gel",
            brand: "Neutrogena",
            category: "face",
            type: "Moisturizer",
            image: "assets/seven.jpg",
            price: 17800
        },
        {
            id: 8,
            name: "Relief Sun SPF50+",
            brand: "Beauty of Joseon",
            category: "face",
            type: "Sunscreen",
            image: "assets/eight.jpg",
            price: 16000
        },
        {
            id: 9,
            name: "Gentle Skin Cleanser",
            brand: "Cetaphil",
            category: "face",
            type: "Cleanser",
            image: "assets/nine.jpg",
            price: 19500
        },
        {
            id: 10,
            name: "Glycolic Acid 7% Exfoliating Toner",
            brand: "The Ordinary",
            category: "face",
            type: "Toner",
            image: "assets/ten.jpg",
            price: 25000
        },
        {
            id: 11,
            name: "Nourishing Cocoa Body Lotion",
            brand: "NIVEA",
            category: "body",
            type: "Body Lotion",
            image: "assets/eleven.jpg",
            price: 5240
        },
        {
            id: 12,
            name: "Cocoa Radiant Body Lotion",
            brand: "Vaseline",
            category: "body",
            type: "Body Lotion",
            image: "assets/twelve.jpg",
            price: 13950
        },
        {
            id: 13,
            name: "Cocoa Butter Formula Lotion",
            brand: "Palmer's",
            category: "body",
            type: "Body Lotion",
            image: "assets/thirteen.jpg",
            price: 14650
        },
        {
            id: 14,
            name: "Deeply Nourishing Body Wash",
            brand: "Dove",
            category: "body",
            type: "Body Wash",
            image: "assets/fourteen.jpg",
            price: 8500
        },
        {
            id: 15,
            name: "Moroccan Rose Shea Sugar Scrub",
            brand: "Tree Hut",
            category: "body",
            type: "Body Scrub",
            image: "assets/fifteen.jpg",
            price: 19500
        },
        {
            id: 16,
            name: "Daily Moisturizing Lotion",
            brand: "Aveeno",
            category: "body",
            type: "Body Lotion",
            image: "assets/sixteen.jpg",
            price: 21000
        },
        {
            id: 17,
            name: "Deep Moisture Body Lotion",
            brand: "Neutrogena",
            category: "body",
            type: "Body Lotion",
            image: "assets/seventeen.jpg",
            price: 5100
        },
        {
            id: 18,
            name: "Shea Body Butter",
            brand: "The Body Shop",
            category: "body",
            type: "Body Butter",
            image: "assets/eighteen.jpg",
            price: 40000
        },
        {
            id: 19,
            name: "Atoderm Crème Ultra",
            brand: "Bioderma",
            category: "body",
            type: "Body Moisturizer",
            image: "assets/nineteen.jpg",
            price: 28000
        },
        {
            id: 20,
            name: "The Righteous Butter",
            brand: "Soap & Glory",
            category: "body",
            type: "Body Butter",
            image: "assets/twenty.jpg",
            price: 35000
        }

    ];


    // Mixed display order: face and body products appear together.
    const displayOrder = [
        1, 11, 3, 15, 2,
        12, 4, 16, 5, 13,
        7, 17, 6, 14, 8,
        18, 9, 19, 10, 20
    ];

    const orderedProducts = displayOrder.map(id =>
        products.find(product => product.id === id)
    );


    // Format Nigerian Naira.
    const formatPrice = price => {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 0
        }).format(price);
    };


    // Render product cards.
    function renderProducts(category = "all") {

        const filteredProducts = orderedProducts.filter(product =>
            category === "all" || product.category === category
        );

        featuredCount.textContent = filteredProducts.length;

        productsGrid.innerHTML = filteredProducts.map((product, index) => {

            const priceMarkup = product.price
                ? formatPrice(product.price)
                : "Price to confirm";

            return `
                <article class="featured-product-card"
                         style="--card-index: ${index}">

                    <div class="product-image-box">

                        <span class="product-category-tag">
                            ${product.category === "face" ? "FACE CARE" : "BODY CARE"}
                        </span>

                        <img
                            src="${product.image}"
                            alt="${product.brand} ${product.name}"
                            class="product-photo"
                            loading="lazy"
                            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                        >

                        <div class="product-image-fallback">
                            <i class="fa-regular fa-image"></i>
                            <span>Product image unavailable</span>
                        </div>

                        <button class="quick-add-button"
                                type="button"
                                data-add="${product.id}"
                                aria-label="Add ${product.name} to bag">
                            <i class="fa-solid fa-plus"></i>
                        </button>

                    </div>

                    <div class="product-information">

                        <p class="product-brand">${product.brand}</p>

                        <h3 class="product-name">${product.name}</h3>

                        <p class="product-type">${product.type}</p>

                        <div class="product-card-bottom">

                            <p class="product-price">${priceMarkup}</p>

                            <button class="product-add-button"
                                    type="button"
                                    data-add="${product.id}">
                                ADD TO BAG
                                <i class="fa-solid fa-arrow-right"></i>
                            </button>

                        </div>

                    </div>

                </article>
            `;

        }).join("");

        // Re-trigger entrance animation after filtering.
        productsGrid.classList.remove("products-loaded");
        void productsGrid.offsetWidth;
        productsGrid.classList.add("products-loaded");
    }


    // Read the existing shopping bag.
    function getBag() {
        try {
            return JSON.parse(localStorage.getItem("eloraBag")) || [];
        } catch (error) {
            return [];
        }
    }


    // Save the shopping bag.
    function saveBag(bag) {
        localStorage.setItem("eloraBag", JSON.stringify(bag));
        updateBagCount();
    }


    // Update the header bag counter.
    function updateBagCount() {
        const bag = getBag();
        const totalItems = bag.reduce(
            (total, item) => total + item.quantity,
            0
        );

        document.querySelectorAll(".cart-count").forEach(counter => {
            counter.textContent = totalItems;
        });
    }


    // Add product to bag.
    function addToBag(productId, button) {

        const product = products.find(item => item.id === productId);

        if (!product) return;

        if (!product.price) {
            alert("The price for this product is still being confirmed. Please check back soon.");
            return;
        }

        const bag = getBag();
        const existingProduct = bag.find(item => item.id === productId);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            bag.push({
                id: product.id,
                name: product.name,
                brand: product.brand,
                price: product.price,
                image: product.image,
                category: product.category,
                quantity: 1
            });
        }

        saveBag(bag);

        if (button) {
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fa-solid fa-check"></i> ADDED';
            button.classList.add("is-added");

            setTimeout(() => {
                button.innerHTML = originalText;
                button.classList.remove("is-added");
            }, 1400);
        }
    }


    // Product button events.
    productsGrid.addEventListener("click", event => {
        const addButton = event.target.closest("[data-add]");

        if (!addButton) return;

        const productId = Number(addButton.dataset.add);
        addToBag(productId, addButton);
    });


    // Category filter events.
    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(item =>
                item.classList.remove("is-active")
            );

            button.classList.add("is-active");

            renderProducts(button.dataset.filter);

        });

    });


    // Initial render.
    renderProducts();
    updateBagCount();

});


// ==========================================
// FEATURED PRODUCTS — SCROLL REVEAL
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const featuredSection = document.querySelector(".featured-section");

    if (!featuredSection) return;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    featuredSection.classList.add("motion-ready");

    const featuredObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    featuredSection.classList.add("is-visible");

                    observer.unobserve(featuredSection);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    featuredObserver.observe(featuredSection);

});


/* ==========================================
   ÉLORA EXPERIENCE — SCROLL REVEAL
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const experienceSection = document.querySelector(
        "#elora-experience"
    );

    if (!experienceSection) return;


    // Check the visitor's motion preference

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // Show everything immediately if reduced motion is enabled

    if (prefersReducedMotion) {

        experienceSection.classList.add("is-visible");

        return;

    }


    // Prepare the animation

    experienceSection.classList.add("motion-ready");


    // Observe the section when it enters the screen

    const experienceObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.18,
            rootMargin: "0px 0px -50px 0px"
        }

    );


    experienceObserver.observe(experienceSection);

});


/* ==========================================
   ÉLORA TESTIMONIAL CARD STACK
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const stack = document.getElementById("testimonialStack");
    const nextButton = document.getElementById("testimonialNext");
    const counter = document.getElementById("testimonialCounter");
    const section = document.querySelector(".testimonials-section");

    if (!stack || !nextButton || !counter || !section) return;

    // Fictional sample testimonials for the portfolio concept.
    const testimonials = [
        {
            name: "Amara Okafor",
            location: "Lagos, Nigeria",
            review: "I love how easy it is to discover skincare products here. The collection feels thoughtfully put together."
        },
        {
            name: "Zainab Ibrahim",
            location: "Abuja, Nigeria",
            review: "Finding products for my skincare routine feels so much easier. I love the clean and beautiful shopping experience."
        },
        {
            name: "Tomi Adeyemi",
            location: "Ibadan, Nigeria",
            review: "The website is beautiful, simple to navigate, and makes exploring different skincare brands enjoyable."
        },
        {
            name: "Chioma Eze",
            location: "Enugu, Nigeria",
            review: "I appreciate having different skincare options in one place. Everything feels organised and easy to explore."
        },
        {
            name: "Mariam Bello",
            location: "Kano, Nigeria",
            review: "I enjoy browsing the collections. The presentation makes it easy to find products that interest me."
        },
        {
            name: "Damilola James",
            location: "Lagos, Nigeria",
            review: "From the product selection to the overall design, everything feels elegant and thoughtfully presented."
        },
        {
            name: "Nneka Umeh",
            location: "Port Harcourt, Nigeria",
            review: "I love the variety of skincare brands available. It makes comparing different products much more convenient."
        },
        {
            name: "Fatima Sani",
            location: "Kaduna, Nigeria",
            review: "The shopping experience feels calm and straightforward. I can browse the collections without feeling overwhelmed."
        },
        {
            name: "Bolu Akinwale",
            location: "Abeokuta, Nigeria",
            review: "The product presentation caught my attention. It feels like a lovely little destination for skincare lovers."
        },
        {
            name: "Adaora Nwosu",
            location: "Owerri, Nigeria",
            review: "I love the warm aesthetic and the way the different collections are arranged. It makes browsing enjoyable."
        }
    ];

    let currentIndex = 0;
    let isAnimating = false;
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function renderCards() {
        stack.innerHTML = "";

        for (let depth = 0; depth < 3; depth++) {
            const index = (currentIndex + depth) % testimonials.length;
            const item = testimonials[index];

            const card = document.createElement("article");
            card.className = "testimonial-card";
            card.dataset.depth = depth;

            if (depth === 0 && !reducedMotion) {
                card.classList.add("card-entering");
            }

            const initials = item.name
                .split(" ")
                .map(word => word[0])
                .slice(0, 2)
                .join("");

            card.innerHTML = `
                <div class="testimonial-card-top">
                    <span class="testimonial-quote-icon">“</span>

                    <div class="testimonial-stars" aria-label="Five stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>
                </div>

                <p class="testimonial-review">"${item.review}"</p>

                <div class="testimonial-bottom">
                    <div class="testimonial-avatar">${initials}</div>

                    <div class="testimonial-customer">
                        <strong>${item.name}</strong>
                        <span>${item.location}</span>
                    </div>
                </div>
            `;

            stack.appendChild(card);
        }

        counter.textContent =
            `${String(currentIndex + 1).padStart(2, "0")} / ${String(testimonials.length).padStart(2, "0")}`;
    }

    function moveToNextCard(direction = 1) {
        if (isAnimating) return;

        const topCard = stack.querySelector('[data-depth="0"]');
        if (!topCard) return;

        isAnimating = true;
        nextButton.disabled = true;

        topCard.classList.remove("card-entering");
        topCard.classList.add("is-leaving");

        topCard.style.transition = reducedMotion
            ? "none"
            : "transform 0.38s ease, opacity 0.38s ease";

        topCard.style.transform =
            `translate(${direction * 120}%, -25px) rotate(${direction * 16}deg)`;

        topCard.style.opacity = "0";

        window.setTimeout(() => {
            currentIndex = (currentIndex + 1) % testimonials.length;

            renderCards();

            isAnimating = false;
            nextButton.disabled = false;
        }, reducedMotion ? 50 : 390);
    }

    // Button interaction
    nextButton.addEventListener("click", () => {
        moveToNextCard(1);
    });

    // Drag and swipe interaction
    stack.addEventListener("pointerdown", (event) => {
        const card = event.target.closest('[data-depth="0"]');

        if (!card || isAnimating) return;

        startX = event.clientX;
        currentX = 0;
        isDragging = true;

        card.style.transition = "none";
        card.setPointerCapture(event.pointerId);
    });

    stack.addEventListener("pointermove", (event) => {
        if (!isDragging) return;

        const card = stack.querySelector('[data-depth="0"]');
        if (!card) return;

        currentX = event.clientX - startX;

        const rotation = currentX * 0.045;

        card.style.transform =
            `translateX(${currentX}px) rotate(${rotation}deg)`;
    });

    function finishDragging() {
        if (!isDragging) return;

        isDragging = false;

        const card = stack.querySelector('[data-depth="0"]');
        if (!card) return;

        if (Math.abs(currentX) > 85) {
            moveToNextCard(currentX > 0 ? 1 : -1);
        } else {
            card.style.transition =
                "transform 0.35s ease";

            card.style.transform = "translateX(0) rotate(0)";
        }

        currentX = 0;
    }

    stack.addEventListener("pointerup", finishDragging);
    stack.addEventListener("pointercancel", finishDragging);

    // Reveal section when it enters the viewport
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    section.classList.add("is-visible");
                    observer.unobserve(section);
                }
            });
        }, { threshold: 0.15 });

        observer.observe(section);
    } else {
        section.classList.add("is-visible");
    }

    renderCards();

});


/* ==========================================
   NEWSLETTER SUBSCRIPTION INTERACTION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterEmail = document.getElementById("newsletterEmail");
    const newsletterMessage = document.getElementById("newsletterMessage");
    const newsletterSection = document.querySelector(".newsletter-section");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const email = newsletterEmail.value.trim();

            if (!email || !newsletterEmail.checkValidity()) {
                newsletterMessage.textContent =
                    "Please enter a valid email address.";
                newsletterEmail.focus();
                return;
            }

            newsletterMessage.textContent =
                "Thank you for subscribing! A little more glow is coming your way.";

            newsletterForm.reset();
        });
    }

    if (newsletterSection) {
        if ("IntersectionObserver" in window) {
            const newsletterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        newsletterSection.classList.add("is-visible");
                        newsletterObserver.unobserve(newsletterSection);
                    }
                });
            }, { threshold: 0.15 });

            newsletterObserver.observe(newsletterSection);
        } else {
            newsletterSection.classList.add("is-visible");
        }
    }

});


/* ==========================================
   FOOTER SCROLL REVEAL
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const footer = document.querySelector(".site-footer");

    if (!footer) return;

    if ("IntersectionObserver" in window) {

        const footerObserver = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    footer.classList.add("is-visible");
                    footerObserver.unobserve(footer);
                }

            });

        }, {
            threshold: 0.08
        });

        footerObserver.observe(footer);

    } else {
        footer.classList.add("is-visible");
    }

});


/* ==================================================
   ÉLORA SKIN — SHOP ALL PAGE
   Search, sorting, products and shopping bag
================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const shopGrid = document.getElementById("shopProductsGrid");

    // This code only runs on the Shop All page.
    if (!shopGrid) return;

    const searchInput = document.getElementById("shopSearchInput");
    const clearSearchButton = document.getElementById("clearShopSearch");
    const sortSelect = document.getElementById("shopSort");
    const productCount = document.getElementById("shopProductCount");
    const emptyState = document.getElementById("shopEmptyState");
    const resetSearchButton = document.getElementById("resetShopSearch");

    /*
       PRODUCT PRICES

       These are reference/demo prices in Nigerian Naira.
       Verify current selling prices before accepting real orders.
    */

    const shopProducts = [

        // ORIGINAL 20 PRODUCTS

        {
            id: 1,
            brand: "The Ordinary",
            name: "Niacinamide 10% + Zinc 1%",
            type: "Serum",
            category: "face",
            image: "assets/one.jpg",
            price: 9000
        },
        {
            id: 2,
            brand: "CeraVe",
            name: "Hydrating Cleanser",
            type: "Cleanser",
            category: "face",
            image: "assets/two.jpg",
            price: 30000
        },
        {
            id: 3,
            brand: "La Roche-Posay",
            name: "Anthelios UVMune 400 SPF50+",
            type: "Sunscreen",
            category: "face",
            image: "assets/three.jpg",
            price: 27700
        },
        {
            id: 4,
            brand: "COSRX",
            name: "Advanced Snail 96 Mucin Essence",
            type: "Essence",
            category: "face",
            image: "assets/four.jpg",
            price: 34000
        },
        {
            id: 5,
            brand: "The Ordinary",
            name: "Hyaluronic Acid 2% + B5",
            type: "Hydrating Serum",
            category: "face",
            image: "assets/five.jpg",
            price: 21000
        },
        {
            id: 6,
            brand: "CeraVe",
            name: "Resurfacing Retinol Serum",
            type: "Serum",
            category: "face",
            image: "assets/six.jpg",
            price: 26500
        },
        {
            id: 7,
            brand: "Neutrogena",
            name: "Hydro Boost Water Gel",
            type: "Moisturizer",
            category: "face",
            image: "assets/seven.jpg",
            price: 17800
        },
        {
            id: 8,
            brand: "Beauty of Joseon",
            name: "Relief Sun SPF50+",
            type: "Sunscreen",
            category: "face",
            image: "assets/eight.jpg",
            price: 16000
        },
        {
            id: 9,
            brand: "Cetaphil",
            name: "Gentle Skin Cleanser",
            type: "Cleanser",
            category: "face",
            image: "assets/nine.jpg",
            price: 19500
        },
        {
            id: 10,
            brand: "The Ordinary",
            name: "Glycolic Acid 7% Exfoliating Toner",
            type: "Toner",
            category: "face",
            image: "assets/ten.jpg",
            price: 25000
        },
        {
            id: 11,
            brand: "NIVEA",
            name: "Nourishing Cocoa Body Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/eleven.jpg",
            price: 5240
        },
        {
            id: 12,
            brand: "Vaseline",
            name: "Cocoa Radiant Body Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/twelve.jpg",
            price: 13950
        },
        {
            id: 13,
            brand: "Palmer's",
            name: "Cocoa Butter Formula Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/thirteen.jpg",
            price: 14650
        },
        {
            id: 14,
            brand: "Dove",
            name: "Deeply Nourishing Body Wash",
            type: "Body Wash",
            category: "body",
            image: "assets/fourteen.jpg",
            price: 8500
        },
        {
            id: 15,
            brand: "Tree Hut",
            name: "Moroccan Rose Shea Sugar Scrub",
            type: "Body Scrub",
            category: "body",
            image: "assets/fifteen.jpg",
            price: 19500
        },
        {
            id: 16,
            brand: "Aveeno",
            name: "Daily Moisturizing Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/sixteen.jpg",
            price: 21000
        },
        {
            id: 17,
            brand: "Neutrogena",
            name: "Deep Moisture Body Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/seventeen.jpg",
            price: 5100
        },
        {
            id: 18,
            brand: "The Body Shop",
            name: "Shea Body Butter",
            type: "Body Butter",
            category: "body",
            image: "assets/eighteen.jpg",
            price: 40000
        },
        {
            id: 19,
            brand: "Bioderma",
            name: "Atoderm Crème Ultra",
            type: "Body Moisturizer",
            category: "body",
            image: "assets/nineteen.jpg",
            price: 28000
        },
        {
            id: 20,
            brand: "Soap & Glory",
            name: "The Righteous Butter",
            type: "Body Butter",
            category: "body",
            image: "assets/twenty.jpg",
            price: 35000
        },


        // ADDITIONAL 20 PRODUCTS

        {
            id: 21,
            brand: "Simple",
            name: "Kind to Skin Micellar Water",
            type: "Micellar Water",
            category: "face",
            image: "assets/extra1.jpg",
            price: 7000
        },
        {
            id: 22,
            brand: "Simple",
            name: "Glow Facial Wash",
            type: "Facial Cleanser",
            category: "face",
            image: "assets/extra2.jpg",
            price: 7000
        },
        {
            id: 23,
            brand: "Topicrem",
            name: "Sun Protect SPF50",
            type: "Sunscreen",
            category: "face",
            image: "assets/extra3.jpg",
            price: 18500
        },
        {
            id: 24,
            brand: "Estelin",
            name: "Alpha + Niacinamide Cream",
            type: "Face Cream",
            category: "face",
            image: "assets/extra4.jpg",
            price: 9000
        },
        {
            id: 25,
            brand: "Estelin",
            name: "All-in-One Sunscreen",
            type: "Sunscreen",
            category: "face",
            image: "assets/extra5.jpg",
            price: 6500
        },
        {
            id: 26,
            brand: "NIVEA",
            name: "UV Water Gel Sunscreen",
            type: "Sunscreen",
            category: "face",
            image: "assets/extra6.jpg",
            price: 16500
        },
        {
            id: 27,
            brand: "COSRX",
            name: "Hyaluronic Acid Intensive Cream",
            type: "Moisturizer",
            category: "face",
            image: "assets/extra7.jpg",
            price: 18700
        },
        {
            id: 28,
            brand: "Acwell",
            name: "Licorice pH Balancing Cleansing Toner",
            type: "Toner",
            category: "face",
            image: "assets/extra8.jpg",
            price: 16000
        },
        {
            id: 29,
            brand: "Good Molecules",
            name: "Discoloration Correcting Serum",
            type: "Serum",
            category: "face",
            image: "assets/extra9.jpg",
            price: 20000
        },
        {
            id: 30,
            brand: "CeraVe",
            name: "Foaming Cleanser",
            type: "Cleanser",
            category: "face",
            image: "assets/extra10.jpg",
            price: 23500
        },
        {
            id: 31,
            brand: "Dr Teal's",
            name: "Vitamin C Glow & Radiance Body Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/extra11.jpg",
            price: 12000
        },
        {
            id: 32,
            brand: "Olay",
            name: "Tone Brightening Vitamin C Body Wash",
            type: "Body Wash",
            category: "body",
            image: "assets/extra12.jpg",
            price: 20000
        },
        {
            id: 33,
            brand: "Dr Teal's",
            name: "Glow & Radiance Body Wash",
            type: "Body Wash",
            category: "body",
            image: "assets/extra13.jpg",
            price: 10000
        },
        {
            id: 34,
            brand: "Medix 5.5",
            name: "Glycolic + Lactic Acid Exfoliating Body Wash",
            type: "Exfoliating Body Wash",
            category: "body",
            image: "assets/extra14.jpg",
            price: 19450
        },
        {
            id: 35,
            brand: "Dove",
            name: "Pomegranate & Shea Butter Exfoliating Body Scrub",
            type: "Body Scrub",
            category: "body",
            image: "assets/extra15.jpg",
            price: 12500
        },
        {
            id: 36,
            brand: "Dove",
            name: "Essential Nourishment Body Cream",
            type: "Body Cream",
            category: "body",
            image: "assets/extra16.jpg",
            price: 4350
        },
        {
            id: 37,
            brand: "Dove",
            name: "Body Love Light Care Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/extra17.jpg",
            price: 10800
        },
        {
            id: 38,
            brand: "NIVEA",
            name: "Radiant & Beauty Even Glow Body Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/extra18.jpg",
            price: 9000
        },
        {
            id: 39,
            brand: "Vaseline",
            name: "Gluta-Hya Serum Burst Lotion Dewy Radiance",
            type: "Body Lotion",
            category: "body",
            image: "assets/extra19.jpg",
            price: 14000
        },
        {
            id: 40,
            brand: "Face Facts",
            name: "Hyaluronic Body Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/extra20.jpg",
            price: 6500
        }

    ];


    // Mix face and body products throughout the grid.
    const displayOrder = [
        1, 11, 21, 31, 3, 15, 23, 35,
        2, 12, 22, 32, 4, 16, 24, 36,
        5, 13, 25, 33, 7, 17, 27, 37,
        6, 14, 26, 34, 8, 18, 28, 38,
        9, 19, 29, 39, 10, 20, 30, 40
    ];

    const orderedProducts = displayOrder
        .map(id => shopProducts.find(product => product.id === id))
        .filter(Boolean);


    // Format prices in Nigerian Naira.
    const formatShopPrice = price => {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 0
        }).format(price);
    };


    // Escape text before placing product information into HTML.
    const escapeHTML = value => {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    };


    // Read the shared shopping bag.
    function getShopBag() {
        try {
            const savedBag = JSON.parse(
                localStorage.getItem("eloraBag")
            );

            return Array.isArray(savedBag) ? savedBag : [];

        } catch (error) {
            return [];
        }
    }


    // Save to the same bag used by the rest of the website.
    function saveShopBag(bag) {
        localStorage.setItem("eloraBag", JSON.stringify(bag));
        updateShopBagCount();
    }


    // Update all bag counters on the page.
    function updateShopBagCount() {
        const bag = getShopBag();

        const totalItems = bag.reduce((total, item) => {
            return total + (Number(item.quantity) || 0);
        }, 0);

        document.querySelectorAll(".cart-count").forEach(counter => {
            counter.textContent = totalItems;
        });
    }


    // Add a product to the shared shopping bag.
    function addShopProduct(productId, button) {

        const product = shopProducts.find(item => item.id === productId);

        if (!product) return;

        if (!Number.isFinite(product.price) || product.price <= 0) {
            alert("The price for this product is not available yet.");
            return;
        }

        const bag = getShopBag();

        const existingProduct = bag.find(item => {
            return Number(item.id) === productId;
        });

        if (existingProduct) {

            existingProduct.quantity =
                (Number(existingProduct.quantity) || 0) + 1;

        } else {

            bag.push({
                id: product.id,
                name: product.name,
                brand: product.brand,
                price: product.price,
                image: product.image,
                category: product.category,
                quantity: 1
            });

        }

        saveShopBag(bag);

        // Give the visitor a clear visual confirmation.
        if (button) {

            const originalHTML = button.innerHTML;

            button.innerHTML =
                '<span>ADDED TO BAG</span><i class="fa-solid fa-check"></i>';

            button.classList.add("is-added");
            button.disabled = true;

            window.setTimeout(() => {
                button.innerHTML = originalHTML;
                button.classList.remove("is-added");
                button.disabled = false;
            }, 1200);

        }

    }


    // Create an individual product card.
    function createShopProductCard(product, index) {

        const card = document.createElement("article");

        card.className = "shop-product-card";
        card.style.setProperty("--shop-delay", `${(index % 8) * 65}ms`);

        card.innerHTML = `
            <div class="shop-product-image">

                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.brand)} ${escapeHTML(product.name)}"
                    loading="lazy"
                >

                <div class="shop-product-image-fallback">
                    <i class="fa-regular fa-image"></i>
                    <span>Product image unavailable</span>
                </div>

                <button
                    type="button"
                    class="shop-quick-add"
                    data-shop-add="${product.id}"
                    aria-label="Add ${escapeHTML(product.name)} to bag"
                >
                    <i class="fa-solid fa-plus"></i>
                </button>

            </div>

            <div class="shop-product-information">

                <p class="shop-product-brand">
                    ${escapeHTML(product.brand)}
                </p>

                <h2 class="shop-product-name">
                    ${escapeHTML(product.name)}
                </h2>

                <p class="shop-product-type">
                    ${escapeHTML(product.type)}
                </p>

                <div class="shop-product-bottom">

                    <p class="shop-product-price">
                        ${formatShopPrice(product.price)}
                    </p>

                    <button
                        type="button"
                        class="shop-add-button"
                        data-shop-add="${product.id}"
                    >
                        <span>ADD TO BAG</span>
                        <i class="fa-solid fa-arrow-right"></i>
                    </button>

                </div>

            </div>
        `;

        const image = card.querySelector("img");
        const fallback = card.querySelector(".shop-product-image-fallback");

        image.addEventListener("error", () => {
            image.style.display = "none";
            fallback.style.display = "flex";
        }, { once: true });

        return card;
    }


    // Current search and sorting state.
    let currentSearch = "";
    let currentSort = "featured";


    // Filter and sort the products.
    function getVisibleShopProducts() {

        let visibleProducts = orderedProducts.filter(product => {

            const searchableText = `
                ${product.name}
                ${product.brand}
                ${product.type}
            `.toLowerCase();

            return searchableText.includes(currentSearch);
        });


        if (currentSort === "price-low") {

            visibleProducts.sort((a, b) => a.price - b.price);

        } else if (currentSort === "price-high") {

            visibleProducts.sort((a, b) => b.price - a.price);

        } else if (currentSort === "name") {

            visibleProducts.sort((a, b) =>
                a.name.localeCompare(b.name)
            );

        }

        return visibleProducts;
    }


    // Render the product grid.
    function renderShopProducts() {

        const visibleProducts = getVisibleShopProducts();

        shopGrid.innerHTML = "";

        visibleProducts.forEach((product, index) => {

            const card = createShopProductCard(product, index);

            shopGrid.appendChild(card);

        });

        productCount.textContent = visibleProducts.length;

        const hasNoResults = visibleProducts.length === 0;

        emptyState.hidden = !hasNoResults;
        shopGrid.hidden = hasNoResults;

        shopGrid.classList.remove("products-loaded");

        // Restart card entrance animation.
        void shopGrid.offsetWidth;

        shopGrid.classList.add("products-loaded");

    }


    // Search as the visitor types.
    if (searchInput) {

        searchInput.addEventListener("input", () => {

            currentSearch = searchInput.value
                .trim()
                .toLowerCase();

            clearSearchButton.hidden = currentSearch.length === 0;

            renderShopProducts();

        });

    }


    // Clear the search.
    if (clearSearchButton) {

        clearSearchButton.addEventListener("click", () => {

            searchInput.value = "";
            currentSearch = "";

            clearSearchButton.hidden = true;

            renderShopProducts();
            searchInput.focus();

        });

    }


    // Sort products.
    if (sortSelect) {

        sortSelect.addEventListener("change", () => {

            currentSort = sortSelect.value;

            renderShopProducts();

        });

    }


    // Reset search from the empty state.
    if (resetSearchButton) {

        resetSearchButton.addEventListener("click", () => {

            searchInput.value = "";
            currentSearch = "";

            clearSearchButton.hidden = true;

            if (sortSelect) {
                sortSelect.value = "featured";
            }

            currentSort = "featured";

            renderShopProducts();

        });

    }


    // Handle both quick-add and full Add to Bag buttons.
    shopGrid.addEventListener("click", event => {

        const addButton = event.target.closest("[data-shop-add]");

        if (!addButton) return;

        const productId = Number(addButton.dataset.shopAdd);

        addShopProduct(productId, addButton);

    });


    // Focus the search field when arriving from a header search icon.
    function focusShopSearch() {

        if (window.location.hash === "#shop-search" && searchInput) {

            window.setTimeout(() => {

                document.getElementById("shop-search")
                    ?.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                searchInput.focus({ preventScroll: true });

            }, 150);

        }

    }


    // Initial page setup.
    renderShopProducts();
    updateShopBagCount();
    focusShopSearch();


    // Keep the bag counter updated if another tab changes the bag.
    window.addEventListener("storage", event => {

        if (event.key === "eloraBag") {
            updateShopBagCount();
        }

    });

});


/* =========================================
   ÉLORA SKIN - FACE CARE PAGE
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const faceGrid = document.getElementById("faceCareProductsGrid");

    // Run only on the Face Care page
    if (!faceGrid) return;

    const searchInput = document.getElementById("faceCareSearchInput");
    const clearSearchButton = document.getElementById("clearFaceCareSearch");
    const sortSelect = document.getElementById("faceCareSort");
    const productCount = document.getElementById("faceCareProductCount");
    const emptyState = document.getElementById("faceCareEmptyState");
    const resetSearchButton = document.getElementById("resetFaceCareSearch");

    // Make sure all required HTML elements exist
    if (
        !searchInput ||
        !clearSearchButton ||
        !sortSelect ||
        !emptyState ||
        !resetSearchButton
    ) {
        console.error("Face Care page: One or more required HTML elements are missing.");
        return;
    }


    /* =========================================
       20 FACE CARE PRODUCTS
    ========================================= */

    const faceCareProducts = [

        {
            id: 1,
            brand: "The Ordinary",
            name: "Niacinamide 10% + Zinc 1%",
            type: "Serum",
            category: "face",
            image: "assets/one.jpg",
            price: 9000
        },
        {
            id: 21,
            brand: "Simple",
            name: "Kind to Skin Micellar Water",
            type: "Micellar Water",
            category: "face",
            image: "assets/extra1.jpg",
            price: 7000
        },
        {
            id: 3,
            brand: "La Roche-Posay",
            name: "Anthelios UVMune 400 SPF50+",
            type: "Sunscreen",
            category: "face",
            image: "assets/three.jpg",
            price: 27700
        },
        {
            id: 23,
            brand: "Topicrem",
            name: "Sun Protect SPF50",
            type: "Sunscreen",
            category: "face",
            image: "assets/extra3.jpg",
            price: 18500
        },
        {
            id: 2,
            brand: "CeraVe",
            name: "Hydrating Cleanser",
            type: "Cleanser",
            category: "face",
            image: "assets/two.jpg",
            price: 30000
        },
        {
            id: 22,
            brand: "Simple",
            name: "Glow Facial Wash",
            type: "Facial Wash",
            category: "face",
            image: "assets/extra2.jpg",
            price: 7000
        },
        {
            id: 4,
            brand: "COSRX",
            name: "Advanced Snail 96 Mucin Essence",
            type: "Essence",
            category: "face",
            image: "assets/four.jpg",
            price: 34000
        },
        {
            id: 27,
            brand: "COSRX",
            name: "Hyaluronic Acid Intensive Cream",
            type: "Moisturiser",
            category: "face",
            image: "assets/extra7.jpg",
            price: 18700
        },
        {
            id: 5,
            brand: "The Ordinary",
            name: "Hyaluronic Acid 2% + B5",
            type: "Hydrating Serum",
            category: "face",
            image: "assets/five.jpg",
            price: 21000
        },
        {
            id: 29,
            brand: "Good Molecules",
            name: "Discoloration Correcting Serum",
            type: "Serum",
            category: "face",
            image: "assets/extra9.jpg",
            price: 20000
        },
        {
            id: 7,
            brand: "Neutrogena",
            name: "Hydro Boost Water Gel",
            type: "Moisturiser",
            category: "face",
            image: "assets/seven.jpg",
            price: 17800
        },
        {
            id: 24,
            brand: "Estelin",
            name: "Alpha + Niacinamide Cream",
            type: "Face Cream",
            category: "face",
            image: "assets/extra4.jpg",
            price: 9000
        },
        {
            id: 6,
            brand: "CeraVe",
            name: "Resurfacing Retinol Serum",
            type: "Serum",
            category: "face",
            image: "assets/six.jpg",
            price: 26500
        },
        {
            id: 30,
            brand: "CeraVe",
            name: "Foaming Cleanser",
            type: "Cleanser",
            category: "face",
            image: "assets/extra10.jpg",
            price: 23500
        },
        {
            id: 8,
            brand: "Beauty of Joseon",
            name: "Relief Sun SPF50+",
            type: "Sunscreen",
            category: "face",
            image: "assets/eight.jpg",
            price: 16000
        },
        {
            id: 25,
            brand: "Estelin",
            name: "All-in-One Sunscreen",
            type: "Sunscreen",
            category: "face",
            image: "assets/extra5.jpg",
            price: 6500
        },
        {
            id: 9,
            brand: "Cetaphil",
            name: "Gentle Skin Cleanser",
            type: "Cleanser",
            category: "face",
            image: "assets/nine.jpg",
            price: 19500
        },
        {
            id: 28,
            brand: "Acwell",
            name: "Licorice pH Balancing Cleansing Toner",
            type: "Toner",
            category: "face",
            image: "assets/extra8.jpg",
            price: 16000
        },
        {
            id: 10,
            brand: "The Ordinary",
            name: "Glycolic Acid 7% Exfoliating Toner",
            type: "Toner",
            category: "face",
            image: "assets/ten.jpg",
            price: 25000
        },
        {
            id: 26,
            brand: "NIVEA",
            name: "UV Water Gel Sunscreen",
            type: "Sunscreen",
            category: "face",
            image: "assets/extra6.jpg",
            price: 16500
        }

    ];


    /* =========================================
       PRICE FORMAT
    ========================================= */

    function formatPrice(price) {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 0
        }).format(price);
    }


    /* =========================================
       SAFE HTML TEXT
    ========================================= */

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            const map = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return map[character];
        });
    }


    /* =========================================
       SHOPPING BAG
    ========================================= */

    function getBag() {
        try {
            const bag = JSON.parse(localStorage.getItem("eloraBag"));
            return Array.isArray(bag) ? bag : [];
        } catch (error) {
            return [];
        }
    }


    function updateBagCount() {
        const bag = getBag();

        const totalItems = bag.reduce(function (total, item) {
            return total + (Number(item.quantity) || 0);
        }, 0);

        document.querySelectorAll(".cart-count").forEach(function (counter) {
            counter.textContent = totalItems;
        });
    }


    function saveBag(bag) {
        localStorage.setItem("eloraBag", JSON.stringify(bag));
        updateBagCount();
    }


    function addToBag(productId, button) {

        const product = faceCareProducts.find(function (item) {
            return item.id === Number(productId);
        });

        if (!product) return;

        const bag = getBag();

        const existingProduct = bag.find(function (item) {
            return Number(item.id) === product.id;
        });

        if (existingProduct) {
            existingProduct.quantity =
                (Number(existingProduct.quantity) || 0) + 1;
        } else {
            bag.push({
                id: product.id,
                name: product.name,
                brand: product.brand,
                price: product.price,
                image: product.image,
                category: product.category,
                quantity: 1
            });
        }

        saveBag(bag);

        if (button) {
            const originalText = button.textContent;

            button.textContent = "ADDED TO BAG";
            button.disabled = true;

            setTimeout(function () {
                button.textContent = originalText;
                button.disabled = false;
            }, 1100);
        }
    }


    /* =========================================
       PRODUCT CARD
    ========================================= */

    function createProductCard(product, index) {

        const brand = escapeHTML(product.brand);
        const name = escapeHTML(product.name);
        const type = escapeHTML(product.type);
        const image = escapeHTML(product.image);

        return `
            <article
                class="face-care-product-card"
                style="--card-delay: ${Math.min(index, 7) * 75}ms"
            >

                <div class="face-care-product-image">

                    <img
                        src="${image}"
                        alt="${brand} ${name}"
                        loading="lazy"
                        onerror="this.style.opacity='0';"
                    >

                    <button
                        type="button"
                        class="face-care-quick-add"
                        data-face-add="${product.id}"
                        aria-label="Add ${name} to bag"
                        title="Add to bag"
                    >
                        <i class="fa-solid fa-plus"
                           aria-hidden="true"></i>
                    </button>

                </div>

                <div class="face-care-product-info">

                    <p class="face-care-product-brand">${brand}</p>

                    <h2 class="face-care-product-name">${name}</h2>

                    <p class="face-care-product-type">${type}</p>

                    <p class="face-care-product-price">
                        ${formatPrice(product.price)}
                    </p>

                    <button
                        type="button"
                        class="face-care-add-button"
                        data-face-add="${product.id}"
                    >
                        ADD TO BAG
                    </button>

                </div>

            </article>
        `;
    }


    /* =========================================
       DISPLAY PRODUCTS
    ========================================= */

    function displayProducts() {

        const searchTerm = searchInput.value.trim().toLowerCase();
        const sortValue = sortSelect.value;

        let filteredProducts = faceCareProducts.filter(function (product) {

            const searchableText = `
                ${product.name}
                ${product.brand}
                ${product.type}
            `.toLowerCase();

            return searchableText.includes(searchTerm);
        });


        // Sorting

        if (sortValue === "price-low") {
            filteredProducts.sort(function (a, b) {
                return a.price - b.price;
            });
        }

        if (sortValue === "price-high") {
            filteredProducts.sort(function (a, b) {
                return b.price - a.price;
            });
        }

        if (sortValue === "name") {
            filteredProducts.sort(function (a, b) {
                return a.name.localeCompare(b.name);
            });
        }


        // Product count (kept available even if hidden from the HTML)

        if (productCount) {
            productCount.textContent = filteredProducts.length;
        }


        // Clear search button

        clearSearchButton.hidden = searchInput.value.length === 0;


        // No products found

        if (filteredProducts.length === 0) {
            faceGrid.innerHTML = "";
            faceGrid.classList.remove("products-loaded");
            emptyState.hidden = false;
            return;
        }

        emptyState.hidden = true;


        // Render products

        faceGrid.classList.remove("products-loaded");

        faceGrid.innerHTML = filteredProducts.map(function (product, index) {
            return createProductCard(product, index);
        }).join("");


        // Restart card animations

        void faceGrid.offsetWidth;

        faceGrid.classList.add("products-loaded");
    }


    /* =========================================
       SEARCH AND SORT EVENTS
    ========================================= */

    searchInput.addEventListener("input", displayProducts);

    sortSelect.addEventListener("change", displayProducts);


    clearSearchButton.addEventListener("click", function () {
        searchInput.value = "";
        displayProducts();
        searchInput.focus();
    });


    resetSearchButton.addEventListener("click", function () {
        searchInput.value = "";
        sortSelect.value = "featured";

        displayProducts();
        searchInput.focus();
    });


    /* =========================================
       ADD TO BAG EVENTS
    ========================================= */

    faceGrid.addEventListener("click", function (event) {

        const button = event.target.closest("[data-face-add]");

        if (!button) return;

        addToBag(button.dataset.faceAdd, button);
    });


    /* =========================================
       SEARCH AUTO-FOCUS
    ========================================= */

    if (window.location.hash === "#face-search") {
        setTimeout(function () {
            searchInput.focus();
        }, 300);
    }


    /* =========================================
       INITIALISE PAGE
    ========================================= */

    updateBagCount();
    displayProducts();


    // Update bag count when another tab changes it

    window.addEventListener("storage", function (event) {
        if (event.key === "eloraBag") {
            updateBagCount();
        }
    });

    console.log("ÉLORA Face Care: 20 products loaded.");

});


/* =========================================
   ÉLORA SKIN - BODY CARE PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const bodyGrid = document.getElementById("bodyCareProductsGrid");

    // Only run on the Body Care page.
    if (!bodyGrid) return;

    const searchInput = document.getElementById("bodyCareSearchInput");
    const clearSearchButton = document.getElementById("clearBodyCareSearch");
    const sortSelect = document.getElementById("bodyCareSort");
    const productCount = document.getElementById("bodyCareProductCount");
    const emptyState = document.getElementById("bodyCareEmptyState");
    const resetSearchButton = document.getElementById("resetBodyCareSearch");


    /* -----------------------------------------
       20 BODY CARE PRODUCTS
    ----------------------------------------- */

    const bodyCareProducts = [

        {
            id: 11,
            brand: "NIVEA",
            name: "Nourishing Cocoa Body Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/eleven.jpg",
            price: 5240
        },

        {
            id: 31,
            brand: "Dr Teal's",
            name: "Vitamin C Glow & Radiance Body Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/extra11.jpg",
            price: 12000
        },

        {
            id: 12,
            brand: "Vaseline",
            name: "Cocoa Radiant Body Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/twelve.jpg",
            price: 13950
        },

        {
            id: 32,
            brand: "Olay",
            name: "Tone Brightening Vitamin C Body Wash",
            type: "Body Wash",
            category: "body",
            image: "assets/extra12.jpg",
            price: 20000
        },

        {
            id: 13,
            brand: "Palmer's",
            name: "Cocoa Butter Formula Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/thirteen.jpg",
            price: 14650
        },

        {
            id: 33,
            brand: "Dr Teal's",
            name: "Glow & Radiance Body Wash",
            type: "Body Wash",
            category: "body",
            image: "assets/extra13.jpg",
            price: 10000
        },

        {
            id: 14,
            brand: "Dove",
            name: "Deeply Nourishing Body Wash",
            type: "Body Wash",
            category: "body",
            image: "assets/fourteen.jpg",
            price: 8500
        },

        {
            id: 34,
            brand: "Medix 5.5",
            name: "Glycolic + Lactic Acid Exfoliating Body Wash",
            type: "Exfoliating Body Wash",
            category: "body",
            image: "assets/extra14.jpg",
            price: 19450
        },

        {
            id: 15,
            brand: "Tree Hut",
            name: "Moroccan Rose Shea Sugar Scrub",
            type: "Body Scrub",
            category: "body",
            image: "assets/fifteen.jpg",
            price: 19500
        },

        {
            id: 35,
            brand: "Dove",
            name: "Pomegranate & Shea Butter Exfoliating Body Scrub",
            type: "Body Scrub",
            category: "body",
            image: "assets/extra15.jpg",
            price: 12500
        },

        {
            id: 16,
            brand: "Aveeno",
            name: "Daily Moisturizing Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/sixteen.jpg",
            price: 21000
        },

        {
            id: 36,
            brand: "Dove",
            name: "Essential Nourishment Body Cream",
            type: "Body Cream",
            category: "body",
            image: "assets/extra16.jpg",
            price: 4350
        },

        {
            id: 17,
            brand: "Neutrogena",
            name: "Deep Moisture Body Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/seventeen.jpg",
            price: 5100
        },

        {
            id: 37,
            brand: "Dove",
            name: "Body Love Light Care Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/extra17.jpg",
            price: 10800
        },

        {
            id: 18,
            brand: "The Body Shop",
            name: "Shea Body Butter",
            type: "Body Butter",
            category: "body",
            image: "assets/eighteen.jpg",
            price: 40000
        },

        {
            id: 38,
            brand: "NIVEA",
            name: "Radiant & Beauty Even Glow Body Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/extra18.jpg",
            price: 9000
        },

        {
            id: 19,
            brand: "Bioderma",
            name: "Atoderm Crème Ultra",
            type: "Body Moisturizer",
            category: "body",
            image: "assets/nineteen.jpg",
            price: 28000
        },

        {
            id: 39,
            brand: "Vaseline",
            name: "Gluta-Hya Serum Burst Lotion Dewy Radiance",
            type: "Body Lotion",
            category: "body",
            image: "assets/extra19.jpg",
            price: 14000
        },

        {
            id: 20,
            brand: "Soap & Glory",
            name: "The Righteous Butter",
            type: "Body Butter",
            category: "body",
            image: "assets/twenty.jpg",
            price: 35000
        },

        {
            id: 40,
            brand: "Face Facts",
            name: "Hyaluronic Body Lotion",
            type: "Body Lotion",
            category: "body",
            image: "assets/extra20.jpg",
            price: 6500
        }

    ];


    /* -----------------------------------------
       PRICE FORMAT
    ----------------------------------------- */

    function formatBodyCarePrice(price) {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 0
        }).format(price);
    }


    /* -----------------------------------------
       HTML TEXT PROTECTION
    ----------------------------------------- */

    function escapeBodyCareHTML(value) {
        return String(value).replace(/[&<>"']/g, character => {

            const characters = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return characters[character];
        });
    }


    /* -----------------------------------------
       SHOPPING BAG STORAGE
    ----------------------------------------- */

    function getBodyCareBag() {
        try {
            const savedBag = JSON.parse(
                localStorage.getItem("eloraBag")
            );

            return Array.isArray(savedBag) ? savedBag : [];

        } catch (error) {
            return [];
        }
    }


    function updateBodyCareBagCount() {

        const bag = getBodyCareBag();

        const totalItems = bag.reduce((total, item) => {
            return total + (Number(item.quantity) || 0);
        }, 0);

        document.querySelectorAll(".cart-count").forEach(counter => {
            counter.textContent = totalItems;
        });
    }


    function saveBodyCareBag(bag) {
        localStorage.setItem("eloraBag", JSON.stringify(bag));
        updateBodyCareBagCount();
    }


    /* -----------------------------------------
       ADD PRODUCT TO BAG
    ----------------------------------------- */

    function addBodyCareProduct(productId, button) {

        const product = bodyCareProducts.find(item => {
            return item.id === Number(productId);
        });

        if (!product) return;

        const bag = getBodyCareBag();

        const existingProduct = bag.find(item => {
            return Number(item.id) === product.id;
        });

        if (existingProduct) {

            existingProduct.quantity =
                (Number(existingProduct.quantity) || 0) + 1;

        } else {

            bag.push({
                id: product.id,
                name: product.name,
                brand: product.brand,
                price: product.price,
                image: product.image,
                category: product.category,
                quantity: 1
            });

        }

        saveBodyCareBag(bag);

        if (button) {

            const originalText = button.textContent;

            button.textContent = "ADDED TO BAG";
            button.disabled = true;

            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
            }, 1100);
        }
    }


    /* -----------------------------------------
       PRODUCT CARD
    ----------------------------------------- */

    function createBodyCareCard(product, index) {

        const brand = escapeBodyCareHTML(product.brand);
        const name = escapeBodyCareHTML(product.name);
        const type = escapeBodyCareHTML(product.type);
        const image = escapeBodyCareHTML(product.image);

        return `
            <article
                class="body-care-product-card"
                style="--card-delay: ${Math.min(index, 7) * 75}ms"
            >

                <div class="body-care-product-image">

                    <img
                        src="${image}"
                        alt="${brand} ${name}"
                        loading="lazy"
                    >

                    <button
                        type="button"
                        class="body-care-quick-add"
                        data-body-add="${product.id}"
                        aria-label="Add ${name} to bag"
                        title="Add to bag"
                    >
                        <i class="fa-solid fa-plus"
                           aria-hidden="true"></i>
                    </button>

                </div>

                <div class="body-care-product-info">

                    <p class="body-care-product-brand">
                        ${brand}
                    </p>

                    <h2 class="body-care-product-name">
                        ${name}
                    </h2>

                    <p class="body-care-product-type">
                        ${type}
                    </p>

                    <p class="body-care-product-price">
                        ${formatBodyCarePrice(product.price)}
                    </p>

                    <button
                        type="button"
                        class="body-care-add-button"
                        data-body-add="${product.id}"
                    >
                        ADD TO BAG
                    </button>

                </div>

            </article>
        `;
    }


    /* -----------------------------------------
       SEARCH, SORT AND DISPLAY
    ----------------------------------------- */

    function displayBodyCareProducts() {

        const searchTerm = searchInput.value
            .trim()
            .toLowerCase();

        const sortValue = sortSelect.value;

        let filteredProducts = bodyCareProducts.filter(product => {

            const searchableText = `
                ${product.name}
                ${product.brand}
                ${product.type}
            `.toLowerCase();

            return searchableText.includes(searchTerm);
        });


        // SORT PRODUCTS

        if (sortValue === "price-low") {

            filteredProducts.sort((a, b) => a.price - b.price);

        } else if (sortValue === "price-high") {

            filteredProducts.sort((a, b) => b.price - a.price);

        } else if (sortValue === "name") {

            filteredProducts.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }


        // PRODUCT COUNT

        if (productCount) {
            productCount.textContent = filteredProducts.length;
        }


        // CLEAR SEARCH BUTTON

        clearSearchButton.hidden = searchInput.value.length === 0;


        // EMPTY SEARCH STATE

        if (filteredProducts.length === 0) {

            bodyGrid.innerHTML = "";
            bodyGrid.classList.remove("products-loaded");
            emptyState.hidden = false;

            return;
        }

        emptyState.hidden = true;


        // DISPLAY PRODUCTS

        bodyGrid.classList.remove("products-loaded");

        bodyGrid.innerHTML = filteredProducts
            .map((product, index) => {
                return createBodyCareCard(product, index);
            })
            .join("");


        // RESTART CARD ANIMATIONS

        void bodyGrid.offsetWidth;

        bodyGrid.classList.add("products-loaded");
    }


    /* -----------------------------------------
       EVENT LISTENERS
    ----------------------------------------- */

    searchInput.addEventListener("input", displayBodyCareProducts);

    sortSelect.addEventListener("change", displayBodyCareProducts);


    clearSearchButton.addEventListener("click", () => {

        searchInput.value = "";

        displayBodyCareProducts();

        searchInput.focus();
    });


    resetSearchButton.addEventListener("click", () => {

        searchInput.value = "";
        sortSelect.value = "featured";

        displayBodyCareProducts();

        searchInput.focus();
    });


    // ADD TO BAG EVENT DELEGATION

    bodyGrid.addEventListener("click", event => {

        const addButton = event.target.closest("[data-body-add]");

        if (!addButton) return;

        const productId = addButton.dataset.bodyAdd;

        addBodyCareProduct(productId, addButton);
    });


    /* -----------------------------------------
       SEARCH AUTO-FOCUS
    ----------------------------------------- */

    if (window.location.hash === "#body-search") {

        setTimeout(() => {
            searchInput.focus();
        }, 300);
    }


    /* -----------------------------------------
       INITIAL PAGE SETUP
    ----------------------------------------- */

    updateBodyCareBagCount();

    displayBodyCareProducts();


    // UPDATE BAG COUNT WHEN ANOTHER TAB CHANGES IT

    window.addEventListener("storage", event => {

        if (event.key === "eloraBag") {
            updateBodyCareBagCount();
        }

    });

});


/* =========================================
   ÉLORA SKIN - GLOBAL SHOPPING BAG COUNTER
   Keeps the header count synced across pages
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    function syncEloraBagCount() {

        let bag = [];

        try {
            bag = JSON.parse(localStorage.getItem("eloraBag")) || [];

            if (!Array.isArray(bag)) {
                bag = [];
            }

        } catch (error) {
            bag = [];
        }

        const totalItems = bag.reduce((total, item) => {
            return total + (Number(item.quantity) || 0);
        }, 0);

        document.querySelectorAll(".cart-count").forEach(counter => {
            counter.textContent = totalItems;
        });
    }

    // Update immediately when a page opens
    syncEloraBagCount();

    // Update when the shopping bag changes in another tab
    window.addEventListener("storage", event => {
        if (event.key === "eloraBag") {
            syncEloraBagCount();
        }
    });

    // Update when products are added or removed on this page
    window.addEventListener("pageshow", syncEloraBagCount);

});

/* =====================================================
   ÉLORA SKIN — ABOUT US SCROLL ANIMATION CONTROLLER
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const aboutPage = document.querySelector(".about-page");

    // Run only on the About Us page.
    if (!aboutPage) return;

    const animatedSections = aboutPage.querySelectorAll(`
        .about-story,
        .about-quote,
        .about-curation,
        .about-values,
        .about-promise,
        .about-final-cta
    `);

    // Show everything if the browser doesn't support IntersectionObserver.
    if (!("IntersectionObserver" in window)) {
        animatedSections.forEach(section => {
            section.classList.add("is-visible");
        });

        return;
    }

    const aboutObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");

                // Each section animates once as it enters the viewport.
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    animatedSections.forEach(section => {
        aboutObserver.observe(section);
    });
});


/* =========================================
   ÉLORA SKIN — CONTACT FORM TO WHATSAPP
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !subject || !message) {
            alert("Please complete all fields before sending.");
            return;
        }

        const whatsappMessage =
`Hello ÉLORA SKIN,

My name is ${name}.

Email: ${email}

Subject: ${subject}

Message:
${message}

Thank you.`;

        const whatsappURL =
            `https://wa.me/2347025472886?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });

});


/* =========================================
   ÉLORA SKIN — CONTACT SCROLL CONTROLLER
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const contactPage = document.querySelector(".contact-page");

    if (!contactPage) return;

    const sections = contactPage.querySelectorAll(`
        .contact-intro,
        .contact-options,
        .contact-form-section,
        .contact-closing
    `);

    if (!("IntersectionObserver" in window)) {
        sections.forEach(section => {
            section.classList.add("contact-visible");
        });

        return;
    }

    const contactObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("contact-visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    });

    sections.forEach(section => {
        contactObserver.observe(section);
    });

});
