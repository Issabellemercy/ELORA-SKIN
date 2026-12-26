
/* ==========================================
   ÉLORA SKIN — SHOPPING BAG FUNCTIONALITY
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const cartItemsList = document.getElementById("cartItemsList");
    const emptyCart = document.getElementById("emptyCart");

    const cartItemCount = document.getElementById("cartItemCount");
    const summaryItemCount = document.getElementById("summaryItemCount");

    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartTotal = document.getElementById("cartTotal");

    const checkoutButton = document.getElementById("checkoutButton");
    const orderNotes = document.getElementById("orderNotes");


    // ==========================================
    // STORAGE
    // ==========================================

    function getBag() {

        try {

            const savedBag = JSON.parse(
                localStorage.getItem("eloraBag")
            );

            if (!Array.isArray(savedBag)) {
                return [];
            }

            return savedBag
                .filter(item =>
                    item &&
                    Number.isFinite(Number(item.id)) &&
                    Number.isFinite(Number(item.price)) &&
                    Number(item.price) >= 0
                )
                .map(item => ({
                    ...item,
                    id: Number(item.id),
                    price: Number(item.price),
                    quantity: Math.max(
                        1,
                        Math.floor(Number(item.quantity) || 1)
                    )
                }));

        } catch (error) {

            console.error("Unable to read shopping bag:", error);
            return [];

        }

    }


    function saveBag(bag) {

        localStorage.setItem(
            "eloraBag",
            JSON.stringify(bag)
        );

    }


    // ==========================================
    // PRICE FORMAT
    // ==========================================

    function formatPrice(price) {

        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 0
        }).format(price);

    }


    // ==========================================
    // SAFE TEXT FOR HTML
    // ==========================================

    function escapeHTML(value) {

        return String(value ?? "").replace(
            /[&<>"']/g,
            character => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            })[character]
        );

    }


    // ==========================================
    // UPDATE HEADER BAG COUNTER
    // ==========================================

    function updateBagCount(bag) {

        const totalItems = bag.reduce(
            (total, item) => total + item.quantity,
            0
        );

        document.querySelectorAll(".cart-count").forEach(counter => {
            counter.textContent = totalItems;
        });

    }


    // ==========================================
    // CALCULATE CART TOTALS
    // ==========================================

    function calculateTotals(bag) {

        const totalItems = bag.reduce(
            (total, item) => total + item.quantity,
            0
        );

        const subtotal = bag.reduce(
            (total, item) => total + (item.price * item.quantity),
            0
        );

        return {
            totalItems,
            subtotal
        };

    }


    // ==========================================
    // RENDER CART PRODUCTS
    // ==========================================

    function renderCart() {

        const bag = getBag();

        const totals = calculateTotals(bag);

        updateBagCount(bag);

        cartItemCount.textContent = totals.totalItems;
        summaryItemCount.textContent = totals.totalItems;

        cartSubtotal.textContent = formatPrice(totals.subtotal);
        cartTotal.textContent = formatPrice(totals.subtotal);


        // Show empty cart when there are no products.

        if (bag.length === 0) {

            cartItemsList.innerHTML = "";

            emptyCart.hidden = false;

            checkoutButton.disabled = true;

            return;

        }


        emptyCart.hidden = true;

        checkoutButton.disabled = false;


        // Render every product.

        cartItemsList.innerHTML = bag.map(item => {

            const brand = escapeHTML(item.brand);
            const name = escapeHTML(item.name);
            const image = escapeHTML(item.image);
            const category = escapeHTML(item.category || "Skincare");

            const quantity = item.quantity;
            const price = item.price;

            const itemTotal = price * quantity;

            return `

                <article class="cart-item"
                         data-product-id="${item.id}">

                    <div class="cart-item-image">

                        <img
                            src="${image}"
                            alt="${brand} ${name}"
                            loading="lazy"
                            onerror="
                                this.style.display='none';
                                this.nextElementSibling.style.display='flex';
                            "
                        >

                        <div class="image-fallback" style="display:none;">
                            <i class="fa-regular fa-image"></i>
                        </div>

                    </div>


                    <div class="cart-item-details">

                        <p class="cart-item-brand">
                            ${brand}
                        </p>

                        <h3 class="cart-item-name">
                            ${name}
                        </h3>

                        <p class="cart-item-category">
                            ${category === "face" ? "Face Care" :
                              category === "body" ? "Body Care" : category}
                        </p>

                        <p class="cart-item-unit-price">
                            ${formatPrice(price)}
                        </p>


                        <div class="cart-item-actions">

                            <div class="quantity-control">

                                <button
                                    type="button"
                                    data-quantity-change="-1"
                                    data-id="${item.id}"
                                    aria-label="Decrease quantity">
                                    −
                                </button>

                                <span>${quantity}</span>

                                <button
                                    type="button"
                                    data-quantity-change="1"
                                    data-id="${item.id}"
                                    aria-label="Increase quantity">
                                    +
                                </button>

                            </div>


                            <button
                                type="button"
                                class="remove-item"
                                data-remove="${item.id}">
                                REMOVE
                            </button>

                        </div>

                    </div>


                    <div class="cart-item-total">
                        ${formatPrice(itemTotal)}
                    </div>

                </article>

            `;

        }).join("");

    }


    // ==========================================
    // CHANGE PRODUCT QUANTITY
    // ==========================================

    function changeQuantity(productId, change) {

        const bag = getBag();

        const product = bag.find(
            item => item.id === productId
        );

        if (!product) return;


        product.quantity += change;


        // Remove product if quantity reaches zero.

        const updatedBag = bag.filter(
            item => item.quantity > 0
        );

        saveBag(updatedBag);

        renderCart();

    }


    // ==========================================
    // REMOVE PRODUCT
    // ==========================================

    function removeProduct(productId) {

        const bag = getBag();

        const updatedBag = bag.filter(
            item => item.id !== productId
        );

        saveBag(updatedBag);

        renderCart();

    }


    // ==========================================
    // CART BUTTON EVENTS
    // ==========================================

    cartItemsList.addEventListener("click", event => {

        const quantityButton = event.target.closest(
            "[data-quantity-change]"
        );

        const removeButton = event.target.closest(
            "[data-remove]"
        );


        // Increase or decrease quantity.

        if (quantityButton) {

            const productId = Number(quantityButton.dataset.id);

            const change = Number(
                quantityButton.dataset.quantityChange
            );

            changeQuantity(productId, change);

            return;

        }


        // Remove product.

        if (removeButton) {

            const productId = Number(
                removeButton.dataset.remove
            );

            removeProduct(productId);

        }

    });


    // ==========================================
    // WHATSAPP CHECKOUT
    // ==========================================

    checkoutButton.addEventListener("click", () => {

        const bag = getBag();

        if (bag.length === 0) {

            alert("Your shopping bag is empty.");

            return;

        }


        const totals = calculateTotals(bag);

        const notes = orderNotes.value.trim();


        let message = "Hello ÉLORA SKIN! I'd like to place an order.\n\n";

        message += "MY ORDER\n";
        message += "--------------------------\n";


        bag.forEach((item, index) => {

            message += `${index + 1}. ${item.brand} - ${item.name}\n`;

            message += `Quantity: ${item.quantity}\n`;

            message += `Unit price: ${formatPrice(item.price)}\n`;

            message += `Item total: ${formatPrice(
                item.price * item.quantity
            )}\n\n`;

        });


        message += "--------------------------\n";

        message += `Total items: ${totals.totalItems}\n`;

        message += `Subtotal: ${formatPrice(totals.subtotal)}\n`;

        message += "Delivery: To be confirmed\n";

        message += `Estimated total: ${formatPrice(totals.subtotal)}\n`;


        if (notes) {

            message += "\nORDER NOTES\n";
            message += notes + "\n";

        }


        message += "\nPlease confirm product availability and delivery details. Thank you!";


        const whatsappNumber = "2347025472886";

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


        // Open WhatsApp with the prepared order.

        window.location.href = whatsappURL;

    });


    // ==========================================
    // INITIAL CART DISPLAY
    // ==========================================

    renderCart();


    // Refresh cart if it changes in another browser tab.

    window.addEventListener("storage", event => {

        if (event.key === "eloraBag") {
            renderCart();
        }

    });

});
