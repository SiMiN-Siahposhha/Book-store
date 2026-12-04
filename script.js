
// Book Data
const books = [
    {
        id: 1,
        title: "ملت عشق",
        author: "الیف شافاک",
        category: "novel",
        price: 250000,
        oldPrice: 300000,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400"
    },
    {
        id: 2,
        title: "اثر مرکب",
        author: "دارن هاردی",
        category: "success",
        price: 180000,
        oldPrice: 220000,
        image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400"
    },
    {
        id: 3,
        title: "انسان در جستجوی معنا",
        author: "ویکتور فرانکل",
        category: "psychology",
        price: 220000,
        oldPrice: 220000,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400"
    },
    {
        id: 4,
        title: "شازده کوچولو",
        author: "آنتوان دوسنت اگزوپری",
        category: "novel",
        price: 150000,
        oldPrice: 190000,
        image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400"
    },
    {
        id: 5,
        title: "قدرت عادت",
        author: "چارلز داهیگ",
        category: "psychology",
        price: 280000,
        oldPrice: 320000,
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400"
    },
    {
        id: 6,
        title: "هفت عادت مردمان موثر",
        author: "استفان کاوی",
        category: "success",
        price: 310000,
        oldPrice: 350000,
        image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400"
    },
    {
        id: 7,
        title: "تاریخ جهان",
        author: "ارنست گامبریچ",
        category: "history",
        price: 400000,
        oldPrice: 450000,
        image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400"
    },
    {
        id: 8,
        title: "کیمیاگر",
        author: "پائولو کوئیلو",
        category: "novel",
        price: 190000,
        oldPrice: 240000,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400"
    }
];

// DOM Elements
const bookGrid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const sortBooks = document.getElementById("sortBooks");
const emptyMessage = document.getElementById("emptyMessage");

const cartOverlay = document.getElementById("cartOverlay");
const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("totalPrice");
const checkoutButton = document.getElementById("checkoutButton");

// Application State
let selectedCategory = "all";
let cart = [];

// Format Price
function formatPrice(price) {
    return price.toLocaleString("fa-IR") + " تومان";
}

// Calculate Discount
function calculateDiscount(price, oldPrice) {
    if (oldPrice <= price) return 0;

    return Math.round((1 - price / oldPrice) * 100);
}

// Display Books
function displayBooks(products) {
    bookGrid.innerHTML = "";

    emptyMessage.style.display =
        products.length === 0 ? "block" : "none";

    products.forEach(book => {

        const discount = calculateDiscount(
            book.price,
            book.oldPrice
        );

        const bookCard = document.createElement("div");

        bookCard.className = "book-card";

        bookCard.innerHTML = `
            ${discount > 0
                ? `<span class="discount-badge">${discount}٪ تخفیف</span>`
                : ""
            }

            <img src="${book.image}" alt="${book.title}">

            <h3>${book.title}</h3>

            <p class="book-author">
                نویسنده: ${book.author}
            </p>

            <div class="book-price">
                <span class="current-price">
                    ${formatPrice(book.price)}
                </span>

                ${discount > 0
                    ? `<span class="old-price">
                        ${formatPrice(book.oldPrice)}
                    </span>`
                    : ""
                }
            </div>

            <button class="add-cart" data-id="${book.id}">
                افزودن به سبد خرید +
            </button>
        `;

        bookGrid.appendChild(bookCard);
    });
}

// Filter Books
function filterBooks() {

    const searchText = searchInput.value.trim().toLowerCase();

    let filteredBooks = books.filter(book => {

        const matchesCategory =
            selectedCategory === "all" ||
            book.category === selectedCategory;

        const matchesSearch =
            book.title.toLowerCase().includes(searchText) ||
            book.author.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    // Sort Books
    if (sortBooks.value === "low") {
        filteredBooks.sort((a, b) => a.price - b.price);
    }

    if (sortBooks.value === "high") {
        filteredBooks.sort((a, b) => b.price - a.price);
    }

    displayBooks(filteredBooks);
}

// Category Selection
document.querySelectorAll(".category-card").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".category-card").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterBooks();
    });

});

// Search Events
searchInput.addEventListener("input", filterBooks);

searchButton.addEventListener("click", filterBooks);

// Sorting Event
sortBooks.addEventListener("change", filterBooks);

// Add To Cart
bookGrid.addEventListener("click", event => {

    if (!event.target.classList.contains("add-cart")) {
        return;
    }

    const bookId = Number(event.target.dataset.id);

    addToCart(bookId);
});

// Add Book Function
function addToCart(bookId) {

    const selectedBook = books.find(book => book.id === bookId);

    if (!selectedBook) return;

    const existingItem = cart.find(item => item.id === bookId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...selectedBook,
            quantity: 1
        });
    }

    updateCart();

}

// Update Cart
function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                سبد خرید شما خالی است.
            </p>
        `;

    }

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <p>${formatPrice(item.price)}</p>
            </div>

            <div class="quantity-controls">

                <button data-action="increase" data-id="${item.id}">
                    +
                </button>

                <span>${item.quantity}</span>

                <button data-action="decrease" data-id="${item.id}">
                    -
                </button>

            </div>
        `;

        cartItems.appendChild(cartItem);

    });

    cartCount.textContent = count.toLocaleString("fa-IR");

    totalPrice.textContent = formatPrice(total);

    checkoutButton.disabled = cart.length === 0;

}

// Change Quantity
cartItems.addEventListener("click", event => {

    const action = event.target.dataset.action;

    if (!action) return;

    const bookId = Number(event.target.dataset.id);

    const item = cart.find(book => book.id === bookId);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(book => book.id !== bookId);
        }
    }

    updateCart();

});

// Open Cart
openCart.addEventListener("click", () => {
    cartOverlay.classList.add("show");
});

// Close Cart
closeCart.addEventListener("click", () => {
    cartOverlay.classList.remove("show");
});

// Close Cart By Clicking Outside
cartOverlay.addEventListener("click", event => {

    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("show");
    }

});

// Checkout
checkoutButton.addEventListener("click", () => {

    alert("این نسخه نمایشی است و پرداخت واقعی ندارد.");

});

// Initial Render
displayBooks(books);
updateCart();
