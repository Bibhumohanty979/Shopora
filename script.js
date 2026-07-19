const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",

        price: 2499,
        oldPrice: 3499,

        rating: 4.7,
        reviews: 184,

        badge: "Popular",
        badgeClass: "popular",

        stock: true,

        image:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",

        description:
            "Premium wireless headphones with immersive sound, comfortable ear cushions and long-lasting battery life."
    },


    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",

        price: 3999,
        oldPrice: 5499,

        rating: 4.6,
        reviews: 156,

        badge: "Sale",
        badgeClass: "sale",

        stock: true,

        image:
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",

        description:
            "A stylish smartwatch with activity tracking, notifications, fitness monitoring and a modern everyday design."
    },


    {
        id: 3,
        name: "Classic Sneakers",
        category: "Fashion",

        price: 1899,
        oldPrice: 2599,

        rating: 4.5,
        reviews: 121,

        badge: "Trending",
        badgeClass: "popular",

        stock: true,

        image:
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",

        description:
            "Comfortable everyday sneakers featuring a lightweight design, cushioned sole and versatile modern styling."
    },


    {
        id: 4,
        name: "Premium Sunglasses",
        category: "Accessories",

        price: 1299,
        oldPrice: 1899,

        rating: 4.4,
        reviews: 89,

        badge: "Sale",
        badgeClass: "sale",

        stock: true,

        image:
            "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",

        description:
            "Modern premium sunglasses designed with a lightweight frame and stylish lenses for a sophisticated everyday look."
    },


    {
        id: 5,
        name: "Minimal Table Lamp",
        category: "Home",

        price: 1599,
        oldPrice: 2199,

        rating: 4.8,
        reviews: 203,

        badge: "Top Rated",
        badgeClass: "popular",

        stock: true,

        image:
            "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",

        description:
            "A beautiful minimalist table lamp that adds warm lighting and a clean contemporary touch to your living space."
    },


    {
        id: 6,
        name: "Leather Backpack",
        category: "Accessories",

        price: 2799,
        oldPrice: 3799,

        rating: 4.6,
        reviews: 147,

        badge: "New",
        badgeClass: "new",

        stock: true,

        image:
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",

        description:
            "A spacious and stylish backpack with a premium appearance, practical compartments and comfortable everyday carrying."
    },


    {
        id: 7,
        name: "Casual Denim Jacket",
        category: "Fashion",

        price: 2299,
        oldPrice: 3199,

        rating: 4.5,
        reviews: 112,

        badge: "New",
        badgeClass: "new",

        stock: true,

        image:
            "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=80",

        description:
            "A versatile denim jacket with a timeless casual style, comfortable fit and easy layering for everyday outfits."
    },


    {
        id: 8,
        name: "Bluetooth Speaker",
        category: "Electronics",

        price: 1999,
        oldPrice: 2799,

        rating: 4.7,
        reviews: 231,

        badge: "Popular",
        badgeClass: "popular",

        stock: true,

        image:
            "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80",

        description:
            "Portable Bluetooth speaker delivering clear audio, powerful sound and convenient wireless listening wherever you go."
    },


    {
        id: 9,
        name: "Modern Desk Chair",
        category: "Home",

        price: 6499,
        oldPrice: 7999,

        rating: 4.8,
        reviews: 98,

        badge: "Top Rated",
        badgeClass: "popular",

        stock: true,

        image:
            "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=900&q=80",

        description:
            "A comfortable modern chair with supportive seating and a clean design suitable for home offices and study spaces."
    },


    {
        id: 10,
        name: "Classic Wrist Watch",
        category: "Accessories",

        price: 2199,
        oldPrice: 2999,

        rating: 4.6,
        reviews: 174,

        badge: "Sale",
        badgeClass: "sale",

        stock: true,

        image:
            "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",

        description:
            "An elegant wrist watch featuring a timeless dial, refined styling and a versatile design for everyday occasions."
    },


    {
        id: 11,
        name: "Cotton Casual Shirt",
        category: "Fashion",

        price: 1199,
        oldPrice: 1699,

        rating: 4.3,
        reviews: 76,

        badge: "",
        badgeClass: "",

        stock: true,

        image:
            "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=80",

        description:
            "A comfortable casual shirt made for effortless everyday styling with a clean look and relaxed modern fit."
    },


    {
        id: 12,
        name: "Wireless Keyboard",
        category: "Electronics",

        price: 1799,
        oldPrice: 2399,

        rating: 4.5,
        reviews: 133,

        badge: "New",
        badgeClass: "new",

        stock: true,

        image:
            "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",

        description:
            "A compact wireless keyboard designed for smooth typing, a clean workspace and convenient everyday productivity."
    }

];


/* =========================================================
   APPLICATION STATE

   These variables will also be used by Parts 3B, 3C and 3D.
========================================================= */

let selectedCategory = "All";

let searchQuery = "";

let sortOption = "default";

let currentModalProductId = null;


/*
   Load saved cart and wishlist data if available.

   try/catch prevents the website from breaking if
   Local Storage contains invalid data.
*/

let cart = [];

let wishlist = [];


try {

    cart =
        JSON.parse(
            localStorage.getItem("shoporaCart")
        ) || [];

}
catch (error) {

    cart = [];

}


try {

    wishlist =
        JSON.parse(
            localStorage.getItem("shoporaWishlist")
        ) || [];

}
catch (error) {

    wishlist = [];

}


/* =========================================================
   DOM ELEMENTS
========================================================= */

const productGrid =
    document.getElementById("productGrid");


const productCount =
    document.getElementById("productCount");


const emptyState =
    document.getElementById("emptyState");


const activeCategoryText =
    document.getElementById("activeCategoryText");


/* =========================================================
   CURRENCY FORMATTER
========================================================= */

const currencyFormatter =
    new Intl.NumberFormat(
        "en-IN",
        {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }
    );


function formatPrice(price) {

    return currencyFormatter.format(price);

}


/* =========================================================
   FIND PRODUCT BY ID
========================================================= */

function getProductById(productId) {

    return products.find(
        product =>
            product.id === Number(productId)
    );

}


/* =========================================================
   CALCULATE DISCOUNT
========================================================= */

function calculateDiscount(
    price,
    oldPrice
) {

    if (
        !oldPrice ||
        oldPrice <= price
    ) {

        return 0;

    }


    return Math.round(

        (
            (
                oldPrice - price
            )
            /
            oldPrice
        )
        *
        100

    );

}


/* =========================================================
   CHECK IF PRODUCT IS IN WISHLIST
========================================================= */

function isInWishlist(productId) {

    return wishlist.includes(
        Number(productId)
    );

}


/* =========================================================
   GENERATE STAR RATING
========================================================= */

function generateStars(rating) {

    let starsHTML = "";


    const fullStars =
        Math.floor(rating);


    const decimal =
        rating - fullStars;


    const hasHalfStar =
        decimal >= 0.25 &&
        decimal < 0.75;


    let emptyStars;


    if (hasHalfStar) {

        emptyStars =
            5 -
            fullStars -
            1;

    }
    else {

        const roundedFullStars =
            Math.round(rating);

        emptyStars =
            5 -
            roundedFullStars;

    }


    const actualFullStars =
        hasHalfStar
            ? fullStars
            : Math.round(rating);


    for (
        let i = 0;
        i < actualFullStars;
        i++
    ) {

        starsHTML +=
            '<i class="fa-solid fa-star"></i>';

    }


    if (hasHalfStar) {

        starsHTML +=
            '<i class="fa-solid fa-star-half-stroke"></i>';

    }


    for (
        let i = 0;
        i < emptyStars;
        i++
    ) {

        starsHTML +=
            '<i class="fa-regular fa-star"></i>';

    }


    return starsHTML;

}


/* =========================================================
   GET FILTERED AND SORTED PRODUCTS
========================================================= */

function getVisibleProducts() {

    let visibleProducts =
        [...products];


    /* -------------------------------
       CATEGORY FILTER
    -------------------------------- */

    if (
        selectedCategory !== "All"
    ) {

        visibleProducts =
            visibleProducts.filter(

                product =>
                    product.category ===
                    selectedCategory

            );

    }


    /* -------------------------------
       SEARCH FILTER
    -------------------------------- */

    const cleanSearch =
        searchQuery
            .trim()
            .toLowerCase();


    if (cleanSearch) {

        visibleProducts =
            visibleProducts.filter(

                product => {

                    return (

                        product.name
                            .toLowerCase()
                            .includes(
                                cleanSearch
                            )

                        ||

                        product.category
                            .toLowerCase()
                            .includes(
                                cleanSearch
                            )

                        ||

                        product.description
                            .toLowerCase()
                            .includes(
                                cleanSearch
                            )

                    );

                }

            );

    }


    /* -------------------------------
       SORT PRODUCTS
    -------------------------------- */

    switch (sortOption) {


        case "price-low":

            visibleProducts.sort(

                (a, b) =>
                    a.price -
                    b.price

            );

            break;


        case "price-high":

            visibleProducts.sort(

                (a, b) =>
                    b.price -
                    a.price

            );

            break;


        case "rating":

            visibleProducts.sort(

                (a, b) =>
                    b.rating -
                    a.rating

            );

            break;


        case "name":

            visibleProducts.sort(

                (a, b) =>
                    a.name.localeCompare(
                        b.name
                    )

            );

            break;


        default:

            /*
               Keep original product order
               for "Featured".
            */

            break;

    }


    return visibleProducts;

}


/* =========================================================
   CREATE SINGLE PRODUCT CARD
========================================================= */

function createProductCard(product) {

    const discount =
        calculateDiscount(
            product.price,
            product.oldPrice
        );


    const wished =
        isInWishlist(
            product.id
        );


    const badgeHTML =
        product.badge

            ?

            `
            <span
                class="product-badge ${product.badgeClass}"
            >
                ${product.badge}
            </span>
            `

            :

            "";


    const oldPriceHTML =
        product.oldPrice &&
        product.oldPrice > product.price

            ?

            `
            <span class="old-price">
                ${formatPrice(product.oldPrice)}
            </span>
            `

            :

            "";


    const discountHTML =
        discount > 0

            ?

            `
            <span class="discount-label">
                ${discount}% OFF
            </span>
            `

            :

            "";


    const stockHTML =
        product.stock

            ?

            `
            <span class="stock-status">
                In Stock
            </span>
            `

            :

            `
            <span
                class="stock-status out-of-stock"
            >
                Out of Stock
            </span>
            `;


    return `

        <article
            class="product-card"
            data-product-id="${product.id}"
        >

            <!-- Product Image -->

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >


                ${badgeHTML}


                <!-- Wishlist -->

                <button
                    type="button"
                    class="
                        product-wishlist-btn
                        ${wished ? "active" : ""}
                    "
                    data-wishlist-id="${product.id}"
                    aria-label="
                        ${wished
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                    "
                    title="
                        ${wished
                            ? "Remove from Wishlist"
                            : "Add to Wishlist"
                        }
                    "
                >

                    <i
                        class="
                            ${wished
                                ? "fa-solid"
                                : "fa-regular"
                            }
                            fa-heart
                        "
                    ></i>

                </button>


                <!-- Quick View -->

                <button
                    type="button"
                    class="quick-view-btn"
                    data-quick-view-id="${product.id}"
                >

                    <i class="fa-regular fa-eye"></i>

                    Quick View

                </button>

            </div>


            <!-- Product Content -->

            <div class="product-content">


                <!-- Category -->

                <span class="product-category">

                    ${product.category}

                </span>


                <!-- Product Name -->

                <h3
                    class="product-title"
                    data-product-title-id="${product.id}"
                >

                    ${product.name}

                </h3>


                <!-- Description -->

                <p class="product-description">

                    ${product.description}

                </p>


                <!-- Rating / Stock -->

                <div class="product-rating-row">

                    <div class="rating">

                        ${generateStars(product.rating)}

                        <span>

                            ${product.rating}
                            (${product.reviews})

                        </span>

                    </div>


                    ${stockHTML}

                </div>


                <!-- Price -->

                <div class="product-price-row">

                    <div class="product-prices">

                        <span class="current-price">

                            ${formatPrice(product.price)}

                        </span>


                        ${oldPriceHTML}

                    </div>


                    ${discountHTML}

                </div>


                <!-- Add to Cart -->

                <button
                    type="button"
                    class="add-cart-btn"
                    data-add-cart-id="${product.id}"
                    ${product.stock ? "" : "disabled"}
                >

                    <i class="fa-solid fa-cart-plus"></i>

                    ${
                        product.stock
                            ? "Add to Cart"
                            : "Out of Stock"
                    }

                </button>

            </div>

        </article>

    `;

}


/* =========================================================
   RENDER PRODUCTS
========================================================= */

function renderProducts() {

    if (
        !productGrid ||
        !productCount ||
        !emptyState
    ) {

        return;

    }


    const visibleProducts =
        getVisibleProducts();


    /* -------------------------------
       UPDATE PRODUCT COUNT
    -------------------------------- */

    const total =
        visibleProducts.length;


    productCount.textContent =

        total === 1

            ? "1 product found"

            : `${total} products found`;


    /* -------------------------------
       UPDATE ACTIVE CATEGORY TEXT
    -------------------------------- */

    if (activeCategoryText) {

        activeCategoryText.textContent =

            selectedCategory === "All"

                ? "All Products"

                : selectedCategory;

    }


    /* -------------------------------
       EMPTY RESULT
    -------------------------------- */

    if (total === 0) {

        productGrid.innerHTML = "";

        emptyState.classList.add(
            "show"
        );

        return;

    }


    /* -------------------------------
       SHOW PRODUCTS
    -------------------------------- */

    emptyState.classList.remove(
        "show"
    );


    productGrid.innerHTML =

        visibleProducts
            .map(
                createProductCard
            )
            .join("");

}


/* =========================================================
   IMAGE FALLBACK

   If an external image cannot load,
   a clean placeholder will be displayed.
========================================================= */

function handleImageError(event) {

    const image =
        event.target;


    if (
        image.tagName !== "IMG"
    ) {

        return;

    }


    image.onerror = null;


    image.src =

        "data:image/svg+xml;charset=UTF-8," +

        encodeURIComponent(`

            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="800"
                height="600"
                viewBox="0 0 800 600"
            >

                <rect
                    width="800"
                    height="600"
                    fill="#f1f5f9"
                />

                <text
                    x="400"
                    y="285"
                    text-anchor="middle"
                    font-family="Arial, sans-serif"
                    font-size="34"
                    fill="#6c5ce7"
                    font-weight="bold"
                >
                    Shopora
                </text>

                <text
                    x="400"
                    y="335"
                    text-anchor="middle"
                    font-family="Arial, sans-serif"
                    font-size="18"
                    fill="#64748b"
                >
                    Product Image
                </text>

            </svg>

        `);

}


/*
   Detect broken product images globally.
*/

document.addEventListener(
    "error",
    handleImageError,
    true
);


/* =========================================================
   INITIAL PRODUCT DISPLAY
========================================================= */

renderProducts();


const searchInput =
    document.getElementById("searchInput");

const clearSearchBtn =
    document.getElementById("clearSearchBtn");

const categoryFilter =
    document.getElementById("categoryFilter");

const sortFilter =
    document.getElementById("sortFilter");

const resetFiltersBtn =
    document.getElementById("resetFiltersBtn");

const emptyResetBtn =
    document.getElementById("emptyResetBtn");

const categoryCards =
    document.querySelectorAll(".category-card");


/* =========================================================
   DOM ELEMENTS - PRODUCT MODAL
========================================================= */

const productModal =
    document.getElementById("productModal");

const closeProductModal =
    document.getElementById("closeProductModal");

const modalImage =
    document.getElementById("modalImage");

const modalBadge =
    document.getElementById("modalBadge");

const modalCategory =
    document.getElementById("modalCategory");

const modalTitle =
    document.getElementById("modalTitle");

const modalRating =
    document.getElementById("modalRating");

const modalDescription =
    document.getElementById("modalDescription");

const modalStock =
    document.getElementById("modalStock");

const modalPrice =
    document.getElementById("modalPrice");

const modalOldPrice =
    document.getElementById("modalOldPrice");

const modalDiscount =
    document.getElementById("modalDiscount");

const modalAddCart =
    document.getElementById("modalAddCart");

const modalWishlist =
    document.getElementById("modalWishlist");


/* =========================================================
   DOM ELEMENTS - WISHLIST
========================================================= */

const wishlistBtn =
    document.getElementById("wishlistBtn");

const wishlistPanel =
    document.getElementById("wishlistPanel");

const closeWishlist =
    document.getElementById("closeWishlist");

const wishlistItems =
    document.getElementById("wishlistItems");

const wishlistCount =
    document.getElementById("wishlistCount");

const sideOverlay =
    document.getElementById("sideOverlay");


/* =========================================================
   SAVE WISHLIST
========================================================= */

function saveWishlist() {

    localStorage.setItem(
        "shoporaWishlist",
        JSON.stringify(wishlist)
    );

}


/* =========================================================
   SEARCH PRODUCTS
========================================================= */

if (searchInput) {

    searchInput.addEventListener(
        "input",
        function () {

            searchQuery =
                searchInput.value;

            if (clearSearchBtn) {

                clearSearchBtn.classList.toggle(
                    "show",
                    searchQuery.trim() !== ""
                );

            }

            renderProducts();

        }
    );

}


/* =========================================================
   CLEAR SEARCH
========================================================= */

if (clearSearchBtn) {

    clearSearchBtn.addEventListener(
        "click",
        function () {

            searchQuery = "";

            searchInput.value = "";

            clearSearchBtn.classList.remove(
                "show"
            );

            renderProducts();

            searchInput.focus();

        }
    );

}


/* =========================================================
   UPDATE CATEGORY CARDS
========================================================= */

function updateCategoryCards() {

    categoryCards.forEach(

        card => {

            const category =
                card.dataset.category;

            card.classList.toggle(
                "active",
                category === selectedCategory
            );

        }

    );

}


/* =========================================================
   SELECT CATEGORY FROM CATEGORY CARDS
========================================================= */

categoryCards.forEach(

    card => {

        card.addEventListener(
            "click",
            function () {

                selectedCategory =
                    card.dataset.category;

                if (categoryFilter) {

                    categoryFilter.value =
                        selectedCategory;

                }

                updateCategoryCards();

                renderProducts();

                document
                    .getElementById(
                        "productsSection"
                    )
                    ?.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

            }
        );

    }

);


/* =========================================================
   CATEGORY DROPDOWN FILTER
========================================================= */

if (categoryFilter) {

    categoryFilter.addEventListener(
        "change",
        function () {

            selectedCategory =
                categoryFilter.value;

            updateCategoryCards();

            renderProducts();

        }
    );

}


/* =========================================================
   SORT PRODUCTS
========================================================= */

if (sortFilter) {

    sortFilter.addEventListener(
        "change",
        function () {

            sortOption =
                sortFilter.value;

            renderProducts();

        }
    );

}


/* =========================================================
   RESET ALL FILTERS
========================================================= */

function resetAllFilters() {

    selectedCategory = "All";

    searchQuery = "";

    sortOption = "default";


    if (searchInput) {

        searchInput.value = "";

    }


    if (clearSearchBtn) {

        clearSearchBtn.classList.remove(
            "show"
        );

    }


    if (categoryFilter) {

        categoryFilter.value = "All";

    }


    if (sortFilter) {

        sortFilter.value = "default";

    }


    updateCategoryCards();

    renderProducts();

}


/* Reset Button */

if (resetFiltersBtn) {

    resetFiltersBtn.addEventListener(
        "click",
        resetAllFilters
    );

}


/* Empty Result Reset */

if (emptyResetBtn) {

    emptyResetBtn.addEventListener(
        "click",
        resetAllFilters
    );

}


/* =========================================================
   PRODUCT GRID EVENT HANDLING

   Event delegation keeps buttons working even after
   renderProducts() rebuilds the product cards.
========================================================= */

if (productGrid) {

    productGrid.addEventListener(
        "click",
        function (event) {

            /* -------------------------------
               WISHLIST BUTTON
            -------------------------------- */

            const wishlistButton =
                event.target.closest(
                    "[data-wishlist-id]"
                );


            if (wishlistButton) {

                const productId =
                    Number(
                        wishlistButton.dataset
                            .wishlistId
                    );

                toggleWishlist(productId);

                return;

            }


            /* -------------------------------
               QUICK VIEW BUTTON
            -------------------------------- */

            const quickViewButton =
                event.target.closest(
                    "[data-quick-view-id]"
                );


            if (quickViewButton) {

                const productId =
                    Number(
                        quickViewButton.dataset
                            .quickViewId
                    );

                openProductModal(
                    productId
                );

                return;

            }


            /* -------------------------------
               PRODUCT TITLE
            -------------------------------- */

            const productTitle =
                event.target.closest(
                    "[data-product-title-id]"
                );


            if (productTitle) {

                const productId =
                    Number(
                        productTitle.dataset
                            .productTitleId
                    );

                openProductModal(
                    productId
                );

                return;

            }


            /*
               ADD TO CART will be handled
               in Part 3C.
            */

        }
    );

}


/* =========================================================
   OPEN PRODUCT QUICK VIEW
========================================================= */

function openProductModal(productId) {

    const product =
        getProductById(productId);


    if (!product) {

        return;

    }


    currentModalProductId =
        product.id;


    /* Image */

    modalImage.src =
        product.image;

    modalImage.alt =
        product.name;


    /* Badge */

    modalBadge.textContent =
        product.badge || "";


    modalBadge.className =
        "modal-badge";


    if (
        product.badgeClass
    ) {

        modalBadge.classList.add(
            product.badgeClass
        );

    }


    /* Category */

    modalCategory.textContent =
        product.category;


    /* Name */

    modalTitle.textContent =
        product.name;


    /* Rating */

    modalRating.innerHTML = `

        ${generateStars(product.rating)}

        <span>

            ${product.rating}
            (${product.reviews} reviews)

        </span>

    `;


    /* Description */

    modalDescription.textContent =
        product.description;


    /* Stock */

    if (product.stock) {

        modalStock.innerHTML = `

            <i class="fa-solid fa-circle-check"></i>

            In Stock

        `;

        modalStock.classList.remove(
            "out-of-stock"
        );

    }

    else {

        modalStock.innerHTML = `

            <i class="fa-solid fa-circle-xmark"></i>

            Out of Stock

        `;

        modalStock.classList.add(
            "out-of-stock"
        );

    }


    /* Price */

    modalPrice.textContent =
        formatPrice(
            product.price
        );


    /* Old Price */

    if (
        product.oldPrice &&
        product.oldPrice >
        product.price
    ) {

        modalOldPrice.textContent =
            formatPrice(
                product.oldPrice
            );

        modalOldPrice.style.display =
            "";

    }

    else {

        modalOldPrice.textContent =
            "";

        modalOldPrice.style.display =
            "none";

    }


    /* Discount */

    const discount =
        calculateDiscount(
            product.price,
            product.oldPrice
        );


    modalDiscount.textContent =

        discount > 0

            ? `${discount}% OFF`

            : "";


    /* Add to Cart Button */

    modalAddCart.disabled =
        !product.stock;


    modalAddCart.innerHTML =

        product.stock

            ?

            `
            <i class="fa-solid fa-cart-plus"></i>
            Add to Cart
            `

            :

            `
            <i class="fa-solid fa-ban"></i>
            Out of Stock
            `;


    /* Wishlist Button */

    updateModalWishlistButton();


    /* Open Modal */

    productModal.classList.add(
        "show"
    );


    productModal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.classList.add(
        "no-scroll"
    );

}


/* =========================================================
   CLOSE PRODUCT QUICK VIEW
========================================================= */

function closeProductQuickView() {

    productModal.classList.remove(
        "show"
    );


    productModal.setAttribute(
        "aria-hidden",
        "true"
    );


    currentModalProductId =
        null;


    /*
       Only restore scrolling if
       no side panel is open.
    */

    if (
        !wishlistPanel.classList
            .contains("show")
    ) {

        document.body.classList.remove(
            "no-scroll"
        );

    }

}


/* Close Button */

if (closeProductModal) {

    closeProductModal.addEventListener(
        "click",
        closeProductQuickView
    );

}


/* Click Outside Modal */

if (productModal) {

    productModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                productModal
            ) {

                closeProductQuickView();

            }

        }
    );

}


/* =========================================================
   UPDATE MODAL WISHLIST BUTTON
========================================================= */

function updateModalWishlistButton() {

    if (
        currentModalProductId === null
    ) {

        return;

    }


    const wished =
        isInWishlist(
            currentModalProductId
        );


    modalWishlist.classList.toggle(
        "active",
        wished
    );


    modalWishlist.innerHTML =

        wished

            ?

            '<i class="fa-solid fa-heart"></i>'

            :

            '<i class="fa-regular fa-heart"></i>';


    modalWishlist.title =

        wished

            ? "Remove from Wishlist"

            : "Add to Wishlist";


    modalWishlist.setAttribute(

        "aria-label",

        wished

            ? "Remove from wishlist"

            : "Add to wishlist"

    );

}


/* =========================================================
   TOGGLE WISHLIST
========================================================= */

function toggleWishlist(productId) {

    const product =
        getProductById(productId);


    if (!product) {

        return;

    }


    const numericId =
        Number(productId);


    const index =
        wishlist.indexOf(
            numericId
        );


    if (index !== -1) {

        wishlist.splice(
            index,
            1
        );


        /*
           showToast() will be created
           in final Part 3D.
        */

        if (
            typeof showToast ===
            "function"
        ) {

            showToast(
                `${product.name} removed from wishlist`,
                "info"
            );

        }

    }

    else {

        wishlist.push(
            numericId
        );


        if (
            typeof showToast ===
            "function"
        ) {

            showToast(
                `${product.name} added to wishlist`,
                "success"
            );

        }

    }


    saveWishlist();

    updateWishlistCount();

    renderWishlist();

    renderProducts();

    updateModalWishlistButton();

}


/* =========================================================
   MODAL WISHLIST BUTTON
========================================================= */

if (modalWishlist) {

    modalWishlist.addEventListener(
        "click",
        function () {

            if (
                currentModalProductId ===
                null
            ) {

                return;

            }


            toggleWishlist(
                currentModalProductId
            );

        }
    );

}


/* =========================================================
   UPDATE WISHLIST COUNT
========================================================= */

function updateWishlistCount() {

    if (!wishlistCount) {

        return;

    }


    wishlistCount.textContent =
        wishlist.length;


    wishlistCount.style.display =

        wishlist.length > 0

            ? "flex"

            : "none";

}


/* =========================================================
   RENDER WISHLIST
========================================================= */

function renderWishlist() {

    if (!wishlistItems) {

        return;

    }


    /*
       Remove IDs that no longer
       exist in product database.
    */

    wishlist =
        wishlist.filter(

            productId =>
                Boolean(
                    getProductById(
                        productId
                    )
                )

        );


    saveWishlist();


    /* -------------------------------
       EMPTY WISHLIST
    -------------------------------- */

    if (
        wishlist.length === 0
    ) {

        wishlistItems.innerHTML = `

            <div class="empty-panel">

                <i class="fa-regular fa-heart"></i>

                <h3>
                    Your wishlist is empty
                </h3>

                <p>

                    Save products you love
                    and find them easily here.

                </p>

            </div>

        `;

        updateWishlistCount();

        return;

    }


    /* -------------------------------
       WISHLIST PRODUCTS
    -------------------------------- */

    wishlistItems.innerHTML =

        wishlist
            .map(

                productId => {

                    const product =
                        getProductById(
                            productId
                        );


                    return `

                        <div
                            class="wishlist-item"
                        >

                            <div
                                class="wishlist-item-image"
                            >

                                <img
                                    src="${product.image}"
                                    alt="${product.name}"
                                    loading="lazy"
                                >

                            </div>


                            <div
                                class="wishlist-item-info"
                            >

                                <h4
                                    title="${product.name}"
                                >

                                    ${product.name}

                                </h4>


                                <p>

                                    ${formatPrice(product.price)}

                                </p>


                                <button
                                    type="button"
                                    class="wishlist-add-cart"
                                    data-wishlist-cart-id="${product.id}"
                                    ${product.stock ? "" : "disabled"}
                                >

                                    <i class="fa-solid fa-cart-plus"></i>

                                    ${
                                        product.stock
                                            ? "Add to Cart"
                                            : "Out of Stock"
                                    }

                                </button>

                            </div>


                            <button
                                type="button"
                                class="remove-item"
                                data-remove-wishlist-id="${product.id}"
                                aria-label="Remove ${product.name} from wishlist"
                                title="Remove"
                            >

                                <i class="fa-solid fa-xmark"></i>

                            </button>

                        </div>

                    `;

                }

            )
            .join("");


    updateWishlistCount();

}


/* =========================================================
   WISHLIST ITEM EVENTS
========================================================= */

if (wishlistItems) {

    wishlistItems.addEventListener(
        "click",
        function (event) {

            /* Remove Wishlist Item */

            const removeButton =
                event.target.closest(
                    "[data-remove-wishlist-id]"
                );


            if (removeButton) {

                const productId =
                    Number(
                        removeButton.dataset
                            .removeWishlistId
                    );

                toggleWishlist(
                    productId
                );

                return;

            }


            /*
               Wishlist "Add to Cart"
               will be completed in Part 3C.
            */

        }
    );

}


/* =========================================================
   OPEN WISHLIST PANEL
========================================================= */

function openWishlistPanel() {

    /*
       Cart panel will also be handled
       safely in Part 3C.
    */

    const existingCartPanel =
        document.getElementById(
            "cartPanel"
        );


    if (existingCartPanel) {

        existingCartPanel.classList.remove(
            "show"
        );

    }


    wishlistPanel.classList.add(
        "show"
    );


    sideOverlay.classList.add(
        "show"
    );


    document.body.classList.add(
        "no-scroll"
    );


    renderWishlist();

}


/* =========================================================
   CLOSE WISHLIST PANEL
========================================================= */

function closeWishlistPanel() {

    wishlistPanel.classList.remove(
        "show"
    );


    sideOverlay.classList.remove(
        "show"
    );


    document.body.classList.remove(
        "no-scroll"
    );

}


/* Wishlist Navbar Button */

if (wishlistBtn) {

    wishlistBtn.addEventListener(
        "click",
        openWishlistPanel
    );

}


/* Close Wishlist */

if (closeWishlist) {

    closeWishlist.addEventListener(
        "click",
        closeWishlistPanel
    );

}


/* =========================================================
   SIDE OVERLAY CLICK

   This listener will also close the cart once
   Part 3C is added.
========================================================= */

if (sideOverlay) {

    sideOverlay.addEventListener(
        "click",
        function () {

            wishlistPanel.classList.remove(
                "show"
            );


            const existingCartPanel =
                document.getElementById(
                    "cartPanel"
                );


            if (existingCartPanel) {

                existingCartPanel.classList.remove(
                    "show"
                );

            }


            sideOverlay.classList.remove(
                "show"
            );


            document.body.classList.remove(
                "no-scroll"
            );

        }
    );

}


/* =========================================================
   ESCAPE KEY - QUICK VIEW / WISHLIST

   Part 3C will extend this behavior for cart and checkout.
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key !== "Escape"
        ) {

            return;

        }


        /* Product Modal */

        if (
            productModal.classList
                .contains("show")
        ) {

            closeProductQuickView();

        }


        /* Wishlist */

        if (
            wishlistPanel.classList
                .contains("show")
        ) {

            closeWishlistPanel();

        }

    }
);


/* =========================================================
   INITIALIZE PART 3B
========================================================= */

updateCategoryCards();

updateWishlistCount();

renderWishlist();
/* =========================================================
   SHOPORA - E-COMMERCE PRODUCT GALLERY
   PART 3C
   SHOPPING CART, QUANTITY, CHECKOUT & ORDER SUCCESS
========================================================= */


/* =========================================================
   DOM ELEMENTS - CART
========================================================= */

const cartBtn =
    document.getElementById("cartBtn");

const cartPanel =
    document.getElementById("cartPanel");

const closeCart =
    document.getElementById("closeCart");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");

const cartItemSummary =
    document.getElementById("cartItemSummary");

const checkoutBtn =
    document.getElementById("checkoutBtn");


/* =========================================================
   DOM ELEMENTS - CHECKOUT
========================================================= */

const checkoutModal =
    document.getElementById("checkoutModal");

const closeCheckout =
    document.getElementById("closeCheckout");

const checkoutForm =
    document.getElementById("checkoutForm");

const checkoutTotal =
    document.getElementById("checkoutTotal");

const customerName =
    document.getElementById("customerName");

const customerEmail =
    document.getElementById("customerEmail");

const customerPhone =
    document.getElementById("customerPhone");

const customerAddress =
    document.getElementById("customerAddress");

const paymentMethod =
    document.getElementById("paymentMethod");


/* =========================================================
   DOM ELEMENTS - SUCCESS MODAL
========================================================= */

const successModal =
    document.getElementById("successModal");

const successOrderId =
    document.getElementById("successOrderId");

const successOrderTotal =
    document.getElementById("successOrderTotal");

const continueShoppingBtn =
    document.getElementById("continueShoppingBtn");


/* =========================================================
   SAVE CART TO LOCAL STORAGE
========================================================= */

function saveCart() {

    localStorage.setItem(
        "shoporaCart",
        JSON.stringify(cart)
    );

}


/* =========================================================
   CLEAN SAVED CART DATA
========================================================= */

function cleanCartData() {

    if (!Array.isArray(cart)) {

        cart = [];

    }


    cart = cart

        .map(item => {

            return {

                id:
                    Number(item.id),

                quantity:
                    Math.max(
                        1,
                        Number(item.quantity) || 1
                    )

            };

        })

        .filter(item => {

            return Boolean(
                getProductById(item.id)
            );

        });


    saveCart();

}


/* =========================================================
   FIND CART ITEM
========================================================= */

function getCartItem(productId) {

    return cart.find(

        item =>
            Number(item.id) ===
            Number(productId)

    );

}


/* =========================================================
   ADD PRODUCT TO CART
========================================================= */

function addToCart(productId) {

    const product =
        getProductById(productId);


    if (!product) {

        return;

    }


    /* Product unavailable */

    if (!product.stock) {

        if (
            typeof showToast ===
            "function"
        ) {

            showToast(
                `${product.name} is currently out of stock.`,
                "warning"
            );

        }

        return;

    }


    const existingItem =
        getCartItem(product.id);


    /* Already in cart */

    if (existingItem) {

        existingItem.quantity += 1;

    }

    /* New cart item */

    else {

        cart.push({

            id: product.id,

            quantity: 1

        });

    }


    saveCart();

    updateCartCount();

    renderCart();


    if (
        typeof showToast ===
        "function"
    ) {

        showToast(
            `${product.name} added to cart.`,
            "success"
        );

    }

}


/* =========================================================
   PRODUCT CARD - ADD TO CART

   Part 3B already uses event delegation on productGrid.
   We add another listener here specifically for cart buttons.
========================================================= */

if (productGrid) {

    productGrid.addEventListener(
        "click",
        function (event) {

            const addCartButton =
                event.target.closest(
                    "[data-add-cart-id]"
                );


            if (!addCartButton) {

                return;

            }


            const productId =
                Number(
                    addCartButton.dataset
                        .addCartId
                );


            addToCart(productId);

        }
    );

}


/* =========================================================
   QUICK VIEW - ADD TO CART
========================================================= */

if (modalAddCart) {

    modalAddCart.addEventListener(
        "click",
        function () {

            if (
                currentModalProductId ===
                null
            ) {

                return;

            }


            addToCart(
                currentModalProductId
            );

        }
    );

}


/* =========================================================
   WISHLIST - ADD TO CART
========================================================= */

if (wishlistItems) {

    wishlistItems.addEventListener(
        "click",
        function (event) {

            const addButton =
                event.target.closest(
                    "[data-wishlist-cart-id]"
                );


            if (!addButton) {

                return;

            }


            const productId =
                Number(
                    addButton.dataset
                        .wishlistCartId
                );


            addToCart(productId);

        }
    );

}


/* =========================================================
   GET TOTAL NUMBER OF CART ITEMS
========================================================= */

function getCartQuantity() {

    return cart.reduce(

        (total, item) => {

            return (

                total +

                Number(
                    item.quantity || 0
                )

            );

        },

        0

    );

}


/* =========================================================
   UPDATE CART COUNTER
========================================================= */

function updateCartCount() {

    if (!cartCount) {

        return;

    }


    const quantity =
        getCartQuantity();


    cartCount.textContent =
        quantity;


    cartCount.style.display =

        quantity > 0

            ? "flex"

            : "none";

}


/* =========================================================
   CALCULATE CART TOTAL
========================================================= */

function calculateCartTotal() {

    return cart.reduce(

        (total, item) => {

            const product =
                getProductById(
                    item.id
                );


            if (!product) {

                return total;

            }


            return (

                total +

                (
                    product.price *

                    Number(
                        item.quantity || 1
                    )
                )

            );

        },

        0

    );

}


/* =========================================================
   RENDER CART
========================================================= */

function renderCart() {

    if (!cartItems) {

        return;

    }


    /*
       Remove invalid products
       before displaying cart.
    */

    cart =
        cart.filter(

            item =>
                Boolean(
                    getProductById(
                        item.id
                    )
                )

        );


    saveCart();


    const totalQuantity =
        getCartQuantity();


    const totalPrice =
        calculateCartTotal();


    /* Update Cart Summary */

    if (cartItemSummary) {

        cartItemSummary.textContent =
            totalQuantity;

    }


    if (cartTotal) {

        cartTotal.textContent =
            formatPrice(totalPrice);

    }


    updateCartCount();


    /* =====================================================
       EMPTY CART
    ===================================================== */

    if (
        cart.length === 0
    ) {

        cartItems.innerHTML = `

            <div class="empty-panel">

                <i class="fa-solid fa-cart-shopping"></i>

                <h3>
                    Your cart is empty
                </h3>

                <p>

                    Explore our products and add
                    something you love to your cart.

                </p>

            </div>

        `;


        if (checkoutBtn) {

            checkoutBtn.disabled =
                true;

        }


        return;

    }


    /* =====================================================
       CART PRODUCTS
    ===================================================== */

    cartItems.innerHTML =

        cart.map(

            item => {

                const product =
                    getProductById(
                        item.id
                    );


                const quantity =
                    Number(
                        item.quantity
                    );


                const itemTotal =

                    product.price *
                    quantity;


                return `

                    <div
                        class="cart-item"
                    >

                        <!-- Image -->

                        <div
                            class="cart-item-image"
                        >

                            <img
                                src="${product.image}"
                                alt="${product.name}"
                                loading="lazy"
                            >

                        </div>


                        <!-- Information -->

                        <div
                            class="cart-item-info"
                        >

                            <h4
                                title="${product.name}"
                            >

                                ${product.name}

                            </h4>


                            <p>

                                ${formatPrice(itemTotal)}

                            </p>


                            <!-- Quantity -->

                            <div
                                class="quantity-control"
                            >

                                <button
                                    type="button"
                                    data-decrease-cart-id="${product.id}"
                                    aria-label="Decrease quantity"
                                    title="Decrease"
                                >

                                    <i class="fa-solid fa-minus"></i>

                                </button>


                                <span>

                                    ${quantity}

                                </span>


                                <button
                                    type="button"
                                    data-increase-cart-id="${product.id}"
                                    aria-label="Increase quantity"
                                    title="Increase"
                                >

                                    <i class="fa-solid fa-plus"></i>

                                </button>

                            </div>

                        </div>


                        <!-- Remove -->

                        <button
                            type="button"
                            class="remove-item"
                            data-remove-cart-id="${product.id}"
                            aria-label="Remove ${product.name} from cart"
                            title="Remove"
                        >

                            <i class="fa-solid fa-xmark"></i>

                        </button>

                    </div>

                `;

            }

        ).join("");


    /* Enable Checkout */

    if (checkoutBtn) {

        checkoutBtn.disabled =
            false;

    }

}


/* =========================================================
   INCREASE CART QUANTITY
========================================================= */

function increaseCartQuantity(
    productId
) {

    const item =
        getCartItem(
            productId
        );


    if (!item) {

        return;

    }


    item.quantity += 1;


    saveCart();

    renderCart();

}


/* =========================================================
   DECREASE CART QUANTITY
========================================================= */

function decreaseCartQuantity(
    productId
) {

    const item =
        getCartItem(
            productId
        );


    if (!item) {

        return;

    }


    if (
        item.quantity > 1
    ) {

        item.quantity -= 1;

    }

    else {

        /*
           Quantity becomes zero,
           so remove the item.
        */

        removeFromCart(
            productId,
            false
        );

        return;

    }


    saveCart();

    renderCart();

}


/* =========================================================
   REMOVE PRODUCT FROM CART
========================================================= */

function removeFromCart(
    productId,
    showMessage = true
) {

    const product =
        getProductById(
            productId
        );


    cart =
        cart.filter(

            item =>
                Number(item.id) !==
                Number(productId)

        );


    saveCart();

    renderCart();


    if (
        showMessage &&
        product &&
        typeof showToast ===
        "function"
    ) {

        showToast(
            `${product.name} removed from cart.`,
            "info"
        );

    }

}


/* =========================================================
   CART ITEM BUTTON EVENTS
========================================================= */

if (cartItems) {

    cartItems.addEventListener(
        "click",
        function (event) {

            /* -------------------------------
               INCREASE
            -------------------------------- */

            const increaseButton =
                event.target.closest(
                    "[data-increase-cart-id]"
                );


            if (increaseButton) {

                increaseCartQuantity(

                    Number(
                        increaseButton.dataset
                            .increaseCartId
                    )

                );

                return;

            }


            /* -------------------------------
               DECREASE
            -------------------------------- */

            const decreaseButton =
                event.target.closest(
                    "[data-decrease-cart-id]"
                );


            if (decreaseButton) {

                decreaseCartQuantity(

                    Number(
                        decreaseButton.dataset
                            .decreaseCartId
                    )

                );

                return;

            }


            /* -------------------------------
               REMOVE
            -------------------------------- */

            const removeButton =
                event.target.closest(
                    "[data-remove-cart-id]"
                );


            if (removeButton) {

                removeFromCart(

                    Number(
                        removeButton.dataset
                            .removeCartId
                    )

                );

            }

        }
    );

}


/* =========================================================
   OPEN CART PANEL
========================================================= */

function openCartPanel() {

    if (!cartPanel) {

        return;

    }


    /* Close Wishlist */

    if (wishlistPanel) {

        wishlistPanel.classList.remove(
            "show"
        );

    }


    renderCart();


    cartPanel.classList.add(
        "show"
    );


    if (sideOverlay) {

        sideOverlay.classList.add(
            "show"
        );

    }


    document.body.classList.add(
        "no-scroll"
    );

}


/* =========================================================
   CLOSE CART PANEL
========================================================= */

function closeCartPanel() {

    if (!cartPanel) {

        return;

    }


    cartPanel.classList.remove(
        "show"
    );


    if (sideOverlay) {

        sideOverlay.classList.remove(
            "show"
        );

    }


    document.body.classList.remove(
        "no-scroll"
    );

}


/* =========================================================
   CART NAVIGATION BUTTON
========================================================= */

if (cartBtn) {

    cartBtn.addEventListener(
        "click",
        openCartPanel
    );

}


/* =========================================================
   CART CLOSE BUTTON
========================================================= */

if (closeCart) {

    closeCart.addEventListener(
        "click",
        closeCartPanel
    );

}


/* =========================================================
   OPEN CHECKOUT MODAL
========================================================= */

function openCheckoutModal() {

    if (
        cart.length === 0
    ) {

        if (
            typeof showToast ===
            "function"
        ) {

            showToast(
                "Your cart is empty.",
                "warning"
            );

        }

        return;

    }


    const total =
        calculateCartTotal();


    if (checkoutTotal) {

        checkoutTotal.textContent =
            formatPrice(total);

    }


    /* Close Side Panels */

    if (cartPanel) {

        cartPanel.classList.remove(
            "show"
        );

    }


    if (wishlistPanel) {

        wishlistPanel.classList.remove(
            "show"
        );

    }


    if (sideOverlay) {

        sideOverlay.classList.remove(
            "show"
        );

    }


    /* Open Checkout */

    checkoutModal.classList.add(
        "show"
    );


    checkoutModal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.classList.add(
        "no-scroll"
    );

}


/* =========================================================
   CHECKOUT BUTTON
========================================================= */

if (checkoutBtn) {

    checkoutBtn.addEventListener(
        "click",
        openCheckoutModal
    );

}


/* =========================================================
   CLOSE CHECKOUT MODAL
========================================================= */

function closeCheckoutModal() {

    if (!checkoutModal) {

        return;

    }


    checkoutModal.classList.remove(
        "show"
    );


    checkoutModal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.classList.remove(
        "no-scroll"
    );

}


/* Checkout Close Button */

if (closeCheckout) {

    closeCheckout.addEventListener(
        "click",
        closeCheckoutModal
    );

}


/* Click Outside Checkout */

if (checkoutModal) {

    checkoutModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                checkoutModal
            ) {

                closeCheckoutModal();

            }

        }
    );

}


/* =========================================================
   VALIDATE PHONE NUMBER
========================================================= */

function isValidPhone(phone) {

    /*
       Allows 10-digit Indian mobile number.

       Spaces and +91 are cleaned before validation.
    */

    const cleanedPhone =
        phone
            .replace(/\s/g, "")
            .replace("+91", "");


    return /^[6-9]\d{9}$/.test(
        cleanedPhone
    );

}


/* =========================================================
   CHECKOUT FORM SUBMISSION
========================================================= */

if (checkoutForm) {

    checkoutForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            /* -------------------------------
               CART VALIDATION
            -------------------------------- */

            if (
                cart.length === 0
            ) {

                closeCheckoutModal();


                if (
                    typeof showToast ===
                    "function"
                ) {

                    showToast(
                        "Your cart is empty.",
                        "warning"
                    );

                }


                return;

            }


            /* -------------------------------
               GET FORM VALUES
            -------------------------------- */

            const name =
                customerName.value.trim();


            const email =
                customerEmail.value.trim();


            const phone =
                customerPhone.value.trim();


            const address =
                customerAddress.value.trim();


            const payment =
                paymentMethod.value;


            /* -------------------------------
               NAME
            -------------------------------- */

            if (
                name.length < 2
            ) {

                if (
                    typeof showToast ===
                    "function"
                ) {

                    showToast(
                        "Please enter your full name.",
                        "warning"
                    );

                }


                customerName.focus();

                return;

            }


            /* -------------------------------
               EMAIL
            -------------------------------- */

            if (
                !customerEmail
                    .checkValidity()
            ) {

                if (
                    typeof showToast ===
                    "function"
                ) {

                    showToast(
                        "Please enter a valid email address.",
                        "warning"
                    );

                }


                customerEmail.focus();

                return;

            }


            /* -------------------------------
               PHONE
            -------------------------------- */

            if (
                !isValidPhone(phone)
            ) {

                if (
                    typeof showToast ===
                    "function"
                ) {

                    showToast(
                        "Please enter a valid 10-digit mobile number.",
                        "warning"
                    );

                }


                customerPhone.focus();

                return;

            }


            /* -------------------------------
               ADDRESS
            -------------------------------- */

            if (
                address.length < 8
            ) {

                if (
                    typeof showToast ===
                    "function"
                ) {

                    showToast(
                        "Please enter your complete delivery address.",
                        "warning"
                    );

                }


                customerAddress.focus();

                return;

            }


            /* -------------------------------
               PAYMENT
            -------------------------------- */

            if (!payment) {

                if (
                    typeof showToast ===
                    "function"
                ) {

                    showToast(
                        "Please select a payment method.",
                        "warning"
                    );

                }


                paymentMethod.focus();

                return;

            }


            /* =================================================
               CREATE DEMO ORDER
            ================================================= */

            const finalTotal =
                calculateCartTotal();


            const orderId =

                "SHP" +

                Date.now()
                    .toString()
                    .slice(-8);


            /* =================================================
               CLEAR CART
            ================================================= */

            cart = [];


            saveCart();

            updateCartCount();

            renderCart();


            /* Reset Checkout Form */

            checkoutForm.reset();


            /* Close Checkout */

            checkoutModal.classList.remove(
                "show"
            );


            checkoutModal.setAttribute(
                "aria-hidden",
                "true"
            );


            /* =================================================
               SUCCESS MODAL DATA
            ================================================= */

            if (successOrderId) {

                successOrderId.textContent =
                    orderId;

            }


            if (successOrderTotal) {

                successOrderTotal.textContent =
                    formatPrice(
                        finalTotal
                    );

            }


            /* =================================================
               OPEN SUCCESS MODAL
            ================================================= */

            successModal.classList.add(
                "show"
            );


            successModal.setAttribute(
                "aria-hidden",
                "false"
            );


            document.body.classList.add(
                "no-scroll"
            );

        }
    );

}


/* =========================================================
   CLOSE SUCCESS MODAL
========================================================= */

function closeSuccessModal() {

    if (!successModal) {

        return;

    }


    successModal.classList.remove(
        "show"
    );


    successModal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.classList.remove(
        "no-scroll"
    );

}


/* =========================================================
   CONTINUE SHOPPING
========================================================= */

if (continueShoppingBtn) {

    continueShoppingBtn.addEventListener(
        "click",
        function () {

            closeSuccessModal();


            document
                .getElementById(
                    "productsSection"
                )
                ?.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

        }
    );

}


/* =========================================================
   CLICK OUTSIDE SUCCESS MODAL
========================================================= */

if (successModal) {

    successModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                successModal
            ) {

                closeSuccessModal();

            }

        }
    );

}


/* =========================================================
   ESCAPE KEY - CART / CHECKOUT / SUCCESS

   Part 3B already handles Quick View and Wishlist.
   This adds the remaining interfaces.
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key !== "Escape"
        ) {

            return;

        }


        /* Cart */

        if (
            cartPanel &&
            cartPanel.classList
                .contains("show")
        ) {

            closeCartPanel();

        }


        /* Checkout */

        if (
            checkoutModal &&
            checkoutModal.classList
                .contains("show")
        ) {

            closeCheckoutModal();

        }


        /* Success Modal */

        if (
            successModal &&
            successModal.classList
                .contains("show")
        ) {

            closeSuccessModal();

        }

    }
);


/* =========================================================
   INITIALIZE CART
========================================================= */

cleanCartData();

updateCartCount();

renderCart();

/* =========================================================
   SHOPORA - E-COMMERCE PRODUCT GALLERY
   PART 3D
   DARK MODE, TOAST, NAVIGATION & FINAL INITIALIZATION
========================================================= */


/* =========================================================
   DOM ELEMENTS - THEME
========================================================= */

const themeToggle =
    document.getElementById("themeToggle");


/* =========================================================
   DOM ELEMENTS - HERO BUTTONS
========================================================= */

const shopNowBtn =
    document.getElementById("shopNowBtn");

const exploreBtn =
    document.getElementById("exploreCategoriesBtn");


/* =========================================================
   DOM ELEMENTS - TOAST
========================================================= */

const toast =
    document.getElementById("toast");

const toastIcon =
    document.getElementById("toastIcon");

const toastMessage =
    document.getElementById("toastMessage");


/* =========================================================
   TOAST TIMER
========================================================= */

let toastTimer = null;


/* =========================================================
   SHOW TOAST NOTIFICATION
========================================================= */

function showToast(
    message,
    type = "success"
) {

    if (
        !toast ||
        !toastIcon ||
        !toastMessage
    ) {

        return;

    }


    /* Clear previous timer */

    if (toastTimer) {

        clearTimeout(
            toastTimer
        );

    }


    /* Remove previous types */

    toast.classList.remove(
        "success",
        "error",
        "warning",
        "info"
    );


    /* Add current type */

    toast.classList.add(
        type
    );


    /* Message */

    toastMessage.textContent =
        message;


    /* Icon */

    let iconClass =
        "fa-solid fa-circle-check";


    if (
        type === "error"
    ) {

        iconClass =
            "fa-solid fa-circle-xmark";

    }

    else if (
        type === "warning"
    ) {

        iconClass =
            "fa-solid fa-triangle-exclamation";

    }

    else if (
        type === "info"
    ) {

        iconClass =
            "fa-solid fa-circle-info";

    }


    toastIcon.innerHTML = `

        <i class="${iconClass}"></i>

    `;


    /* Show */

    toast.classList.add(
        "show"
    );


    /* Auto Hide */

    toastTimer =
        setTimeout(
            function () {

                toast.classList.remove(
                    "show"
                );

            },

            3000
        );

}


/* =========================================================
   THEME STORAGE
========================================================= */

function saveTheme(theme) {

    localStorage.setItem(
        "shoporaTheme",
        theme
    );

}


/* =========================================================
   GET SAVED THEME
========================================================= */

function getSavedTheme() {

    const savedTheme =
        localStorage.getItem(
            "shoporaTheme"
        );


    if (
        savedTheme === "dark" ||
        savedTheme === "light"
    ) {

        return savedTheme;

    }


    /*
       If no saved preference exists,
       use the device preference.
    */

    if (
        window.matchMedia &&
        window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches
    ) {

        return "dark";

    }


    return "light";

}


/* =========================================================
   UPDATE THEME BUTTON
========================================================= */

function updateThemeButton() {

    if (!themeToggle) {

        return;

    }


    const isDark =
        document.body.classList
            .contains("dark");


    themeToggle.innerHTML =

        isDark

            ?

            '<i class="fa-solid fa-sun"></i>'

            :

            '<i class="fa-solid fa-moon"></i>';


    themeToggle.title =

        isDark

            ? "Switch to Light Mode"

            : "Switch to Dark Mode";


    themeToggle.setAttribute(

        "aria-label",

        isDark

            ? "Switch to light mode"

            : "Switch to dark mode"

    );

}


/* =========================================================
   APPLY THEME
========================================================= */

function applyTheme(theme) {

    const useDark =
        theme === "dark";


    document.body.classList.toggle(
        "dark",
        useDark
    );


    updateThemeButton();

}


/* =========================================================
   INITIAL THEME
========================================================= */

applyTheme(
    getSavedTheme()
);


/* =========================================================
   THEME TOGGLE BUTTON
========================================================= */

if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        function () {

            const currentlyDark =
                document.body.classList
                    .contains("dark");


            const newTheme =
                currentlyDark

                    ? "light"

                    : "dark";


            applyTheme(
                newTheme
            );


            saveTheme(
                newTheme
            );


            showToast(

                newTheme === "dark"

                    ? "Dark mode enabled."

                    : "Light mode enabled.",

                "info"

            );

        }
    );

}


/* =========================================================
   SCROLL TO PRODUCTS
========================================================= */

function scrollToProducts() {

    const productsSection =
        document.getElementById(
            "productsSection"
        );


    if (!productsSection) {

        return;

    }


    productsSection.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


/* =========================================================
   SHOP NOW BUTTON
========================================================= */

if (shopNowBtn) {

    shopNowBtn.addEventListener(
        "click",
        function () {

            resetAllFilters();

            scrollToProducts();

        }
    );

}


/* =========================================================
   EXPLORE PRODUCTS BUTTON
========================================================= */

if (exploreBtn) {

    exploreBtn.addEventListener(
        "click",
        function () {

            scrollToProducts();

        }
    );

}


/* =========================================================
   FOOTER CATEGORY LINKS

   Add data-footer-category="Electronics", etc.
   to footer category links in HTML if present.

   Example:
   <a href="#" data-footer-category="Fashion">Fashion</a>
========================================================= */

const footerCategoryLinks =
    document.querySelectorAll(
        "[data-footer-category]"
    );


footerCategoryLinks.forEach(

    link => {

        link.addEventListener(
            "click",
            function (event) {

                event.preventDefault();


                const category =
                    link.dataset
                        .footerCategory;


                const validCategories = [

                    "All",

                    "Electronics",

                    "Fashion",

                    "Home",

                    "Accessories"

                ];


                if (
                    !validCategories.includes(
                        category
                    )
                ) {

                    return;

                }


                selectedCategory =
                    category;


                searchQuery = "";

                sortOption =
                    "default";


                /* Reset Search */

                if (searchInput) {

                    searchInput.value =
                        "";

                }


                if (clearSearchBtn) {

                    clearSearchBtn
                        .classList
                        .remove(
                            "show"
                        );

                }


                /* Category Dropdown */

                if (categoryFilter) {

                    categoryFilter.value =
                        category;

                }


                /* Sort Dropdown */

                if (sortFilter) {

                    sortFilter.value =
                        "default";

                }


                updateCategoryCards();

                renderProducts();

                scrollToProducts();

            }
        );

    }

);


/* =========================================================
   CURRENT YEAR
========================================================= */

const currentYear =
    document.getElementById(
        "currentYear"
    );


if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


/* =========================================================
   FINAL LOCAL STORAGE VALIDATION
========================================================= */

function validateStoredData() {

    /*
       Ensure cart is always an array.
    */

    if (!Array.isArray(cart)) {

        cart = [];

    }


    /*
       Remove invalid cart products.
    */

    cart =
        cart.filter(

            item => {

                if (
                    !item ||
                    typeof item !==
                        "object"
                ) {

                    return false;

                }


                const product =
                    getProductById(
                        item.id
                    );


                if (!product) {

                    return false;

                }


                item.id =
                    Number(
                        item.id
                    );


                item.quantity =
                    Math.max(

                        1,

                        Number(
                            item.quantity
                        ) || 1

                    );


                return true;

            }

        );


    /*
       Ensure wishlist is always an array.
    */

    if (
        !Array.isArray(
            wishlist
        )
    ) {

        wishlist = [];

    }


    /*
       Convert IDs to numbers,
       remove invalid IDs,
       and remove duplicates.
    */

    wishlist = [

        ...new Set(

            wishlist

                .map(
                    id =>
                        Number(id)
                )

                .filter(
                    id =>
                        Boolean(
                            getProductById(
                                id
                            )
                        )
                )

        )

    ];


    saveCart();

    saveWishlist();

}


/* =========================================================
   CLOSE ALL SIDE PANELS
========================================================= */

function closeAllSidePanels() {

    if (
        cartPanel
    ) {

        cartPanel.classList.remove(
            "show"
        );

    }


    if (
        wishlistPanel
    ) {

        wishlistPanel.classList.remove(
            "show"
        );

    }


    if (
        sideOverlay
    ) {

        sideOverlay.classList.remove(
            "show"
        );

    }


    document.body.classList.remove(
        "no-scroll"
    );

}


/* =========================================================
   SIDE OVERLAY FINAL SAFETY
========================================================= */

if (sideOverlay) {

    sideOverlay.addEventListener(
        "click",
        closeAllSidePanels
    );

}


/* =========================================================
   PRODUCT IMAGE FALLBACK FOR DYNAMIC IMAGES
========================================================= */

document.addEventListener(
    "error",
    function (event) {

        const image =
            event.target;


        if (
            image.tagName !== "IMG"
        ) {

            return;

        }


        /*
           Avoid an infinite error loop.
        */

        if (
            image.dataset
                .fallbackApplied ===
            "true"
        ) {

            return;

        }


        image.dataset
            .fallbackApplied =
            "true";


        image.src =

            "data:image/svg+xml;charset=UTF-8," +

            encodeURIComponent(`

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="800"
                    height="600"
                    viewBox="0 0 800 600"
                >

                    <rect
                        width="800"
                        height="600"
                        fill="#f1f5f9"
                    />

                    <circle
                        cx="400"
                        cy="245"
                        r="55"
                        fill="#ddd6fe"
                    />

                    <text
                        x="400"
                        y="263"
                        text-anchor="middle"
                        font-family="Arial, sans-serif"
                        font-size="42"
                        fill="#6c5ce7"
                    >
                        S
                    </text>

                    <text
                        x="400"
                        y="345"
                        text-anchor="middle"
                        font-family="Arial, sans-serif"
                        font-size="32"
                        font-weight="bold"
                        fill="#334155"
                    >
                        Shopora
                    </text>

                    <text
                        x="400"
                        y="385"
                        text-anchor="middle"
                        font-family="Arial, sans-serif"
                        font-size="17"
                        fill="#64748b"
                    >
                        Product Image
                    </text>

                </svg>

            `);

    },

    true
);


/* =========================================================
   SEARCH WITH ESCAPE KEY

   Pressing Escape while typing in search
   clears the search first.
========================================================= */

if (searchInput) {

    searchInput.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key ===
                    "Escape" &&
                searchInput.value
                    .trim() !== ""
            ) {

                event.stopPropagation();


                searchInput.value =
                    "";

                searchQuery =
                    "";


                if (
                    clearSearchBtn
                ) {

                    clearSearchBtn
                        .classList
                        .remove(
                            "show"
                        );

                }


                renderProducts();

            }

        }
    );

}


/* =========================================================
   KEYBOARD SHORTCUT FOR SEARCH

   "/" focuses the search box unless
   the user is already typing in a form.
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key !== "/"
        ) {

            return;

        }


        const activeElement =
            document.activeElement;


        const tagName =
            activeElement
                ?.tagName
                ?.toLowerCase();


        if (
            tagName === "input" ||
            tagName === "textarea" ||
            tagName === "select"
        ) {

            return;

        }


        if (!searchInput) {

            return;

        }


        event.preventDefault();

        searchInput.focus();

    }
);


/* =========================================================
   PREVENT EMPTY FOOTER LINKS FROM JUMPING TO TOP
========================================================= */

const emptyLinks =
    document.querySelectorAll(
        'a[href="#"]'
    );


emptyLinks.forEach(

    link => {

        /*
           Footer category links already
           have their own functionality.
        */

        if (
            link.hasAttribute(
                "data-footer-category"
            )
        ) {

            return;

        }


        link.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

            }
        );

    }

);


/* =========================================================
   FINAL APPLICATION INITIALIZATION
========================================================= */

function initializeShopora() {

    /* Validate saved information */

    validateStoredData();


    /* Products */

    renderProducts();


    /* Category Active State */

    updateCategoryCards();


    /* Wishlist */

    updateWishlistCount();

    renderWishlist();


    /* Cart */

    updateCartCount();

    renderCart();


    /* Theme */

    applyTheme(
        getSavedTheme()
    );


    /* Current Year */

    if (currentYear) {

        currentYear.textContent =
            new Date()
                .getFullYear();

    }

}


/* =========================================================
   RUN FINAL INITIALIZATION
========================================================= */

initializeShopora();


/* =========================================================
   SHOPORA APPLICATION COMPLETE
========================================================= */


