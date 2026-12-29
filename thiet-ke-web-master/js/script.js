
const products = [
    {
        id: 1,
        name: "Cần câu Carbon Pro 2.1m",
        price: 450000,
        category: "can-cau",
        image: "images/can-cau.jpg",
        icon: "🎣"

    },
    {
        id: 2,
            name: "Máy câu Shimano Pro",
        price: 850000,
        category: "may-cau",
        image: "images/may-cau.jpg",
        icon: "⚙️"
    },
    {
        id: 3,
            name: "Mồi câu giả cao cấp",
        price: 120000,
        category: "moi-cau",
        image: "images/moi-cau.jpg",
        icon: "🐟"
    },
    {
        id: 4,
            name: "Bộ phụ kiện câu cá",
        price: 250000,
        category: "phu-kien",
        image: "images/phu-kien.jpg",
        icon: "🧰"
    }
];

const productCategoryNames = {
    "can-cau": "Cần câu",
    "may-cau": "Máy câu",
    "moi-cau": "Mồi câu",
    "phu-kien": "Phụ kiện"
};

function formatPrice(price) {
    return price.toLocaleString("vi-VN") + " ₫";
}


const productContainer =
    document.getElementById("featured-products");

if (productContainer) {

    productContainer.innerHTML = products.map(product => `
        <div class="product-card">

            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <div class="product-price">
                    ${formatPrice(product.price)}
                </div>

                <a href="detail.html?id=${product.id}" class="detail-button">
                    XEM CHI TIẾT
                </a>

                <button class="add-cart" onclick="addToCart(${product.id})">
                    THÊM VÀO GIỎ
                </button>

            </div>

        </div>
    `).join("");

}


let cart = JSON.parse(
    localStorage.getItem("fishingCart")) || [];

cart = cart.map(item => {
    if (typeof item === "number") {
        return { id: item, quantity: 1 };
    }

    return {id: item.id,quantity: item.quantity || 1};});

function saveCart() {
    localStorage.setItem("fishingCart",JSON.stringify(cart));
}

function addToCart(id, quantity = 1) {

    const product = products.find(
        item => item.id === id
    );

    const existingProduct = cart.find(
        item => item.id === id
    );

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity
        });
    }
    saveCart();
    updateCartCount();

    alert(`Đã thêm ${quantity} sản phẩm vào giỏ hàng!`);
}

function updateCartCount() {

    const count = document.getElementById("cart-count");

    if (count) {
        const total = cart.reduce(
            (sum, item) => sum + item.quantity,
            0
        );

        count.textContent = total;
    }
}
updateCartCount();

const productList = document.getElementById("product-list");

if (productList) {

    const searchInput =
        document.getElementById("search-input");

    const searchBtn =
        document.getElementById("search-btn");

    const sortSelect =
        document.getElementById("sort-price");

    const productTotal =
        document.getElementById("product-total");

    const shopTitle =
        document.getElementById("shop-title");

    // Lấy danh mục từ URL
    const params = new URLSearchParams(
        window.location.search
    );

    const categoryFromURL =
        params.get("category") || "all";

    const categoryRadio = document.querySelector(
        `input[name="category"][value="${categoryFromURL}"]`
    );

    if (categoryRadio) {
        categoryRadio.checked = true;
        if (shopTitle && productCategoryNames[categoryFromURL]) {
            shopTitle.textContent =
                productCategoryNames[categoryFromURL].toLocaleUpperCase("vi-VN");
        }
    }

    // HIỂN THỊ SẢN PHẨM
    function displayProducts(list) {

        productList.innerHTML = "";

        if (list.length === 0) {

            productList.innerHTML = `
                <div class="no-product">
                    <h3>Không tìm thấy sản phẩm!</h3>
                    <p>Vui lòng thử từ khóa khác.</p>
                </div>
            `;

            productTotal.textContent =
                "Không có sản phẩm phù hợp";

            return;
        }

        productTotal.textContent =
            `Hiển thị ${list.length} sản phẩm`;

        list.forEach(product => {

            productList.innerHTML += `
                <div class="product-card">

                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>

                    <div class="product-info">

                        <h3>${product.name}</h3>

                        <div class="product-price">
                            ${formatPrice(product.price)}
                        </div>
						
						<a href="detail.html?id=${product.id}" class="detail-button">
								XEM CHI TIẾT
						</a>

                        <button
                            class="add-cart"
                            onclick="addToCart(${product.id})">
                            THÊM VÀO GIỎ
                        </button>

                    </div>

                </div>
            `;

        });

    }

    // LỌC VÀ SẮP XẾP
    function filterProducts() {

        let result = [...products];

        // LỌC DANH MỤC
        const selectedCategory =
            document.querySelector(
                'input[name="category"]:checked'
            ).value;

        if (selectedCategory !== "all") {

            result = result.filter(
                product =>
                    product.category === selectedCategory
            );

        }

        // TÌM KIẾM
        const keyword =
            searchInput.value.trim().toLowerCase();

        if (keyword) {

            result = result.filter(product =>
                product.name.toLowerCase().includes(keyword)
            );

        }

        // SẮP XẾP GIÁ
        if (sortSelect.value === "low") {

            result.sort(
                (a, b) => a.price - b.price
            );

        } else if (sortSelect.value === "high") {

            result.sort(
                (a, b) => b.price - a.price
            );

        }

        displayProducts(result);

    }

    // SỰ KIỆN TÌM KIẾM
    searchBtn.addEventListener(
        "click",
        filterProducts
    );

    searchInput.addEventListener(
        "input",
        filterProducts
    );

    // SỰ KIỆN LỌC DANH MỤC
    document.querySelectorAll(
        'input[name="category"]'
    ).forEach(radio => {

        radio.addEventListener(
            "change",
            filterProducts
        );

    });

    // SỰ KIỆN SẮP XẾP
    sortSelect.addEventListener(
        "change",
        filterProducts
    );

    // HIỂN THỊ LẦN ĐẦU
    filterProducts();

}

// TRANG CHI TIẾT SẢN PHẨM

const detailContainer = document.getElementById("product-detail");

if (detailContainer) {
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    const product = products.find(item => item.id === productId);

    if (product) {
        detailContainer.innerHTML = `
            <div class="detail-content">

                <div class="detail-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>

                <div class="detail-info">
                    <h1>${product.name}</h1>

                    <p>
                        Sản phẩm câu cá chất lượng, phù hợp
                        cho những người yêu thích bộ môn câu cá.
                    </p>

                    <p>
                        Danh mục: ${productCategoryNames[product.category]}
                    </p>

                    <div class="detail-price">
                        ${formatPrice(product.price)}
                    </div>

                    <label for="detail-quantity">Số lượng:</label>

                    <input
                        type="number"
                        id="detail-quantity"
                        class="detail-quantity"
                        value="1"
                        min="1"
                        max="99"
                    >

                    <button
                        class="detail-button"
                        id="detail-add-cart">
                        THÊM VÀO GIỎ HÀNG
                    </button>

                    <br>

                    <a href="products.html" class="back-products">
                        ← Quay lại sản phẩm
                    </a>
                </div>

            </div>
        `;

        document.getElementById("detail-add-cart")
            .addEventListener("click", function () {

                const quantity = Number(
                    document.getElementById("detail-quantity").value
                );

                if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
                    alert("Vui lòng nhập số lượng từ 1 đến 99!");
                    return;
                }

                addToCart(product.id, quantity);
            });

    } else {
        detailContainer.innerHTML = `
            <h2>Không tìm thấy sản phẩm!</h2>
            <a href="products.html">Quay lại cửa hàng</a>
        `;
    }
}


const cartItemsContainer = document.getElementById("cart-items");
const cartSummaryContainer = document.getElementById("cart-summary");

function displayCart() {

    if (!cartItemsContainer || !cartSummaryContainer) {
        return;
    }

    const lines = cart
        .map(item => ({ ...item, product: products.find(p => p.id === item.id) }))
        .filter(line => line.product);

    if (lines.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🎣</div>
                <p>Giỏ hàng của bạn đang trống.</p>
                <a href="products.html" class="checkout-button">Chọn đồ câu</a>
            </div>
        `;
        cartSummaryContainer.innerHTML = "";
        return;
    }

    const total = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
    const count = lines.reduce((sum, l) => sum + l.quantity, 0);
    const freeFrom = 500000;
    const percent = Math.min(100, Math.round(total / freeFrom * 100));

    cartItemsContainer.innerHTML = lines.map(({ id, quantity, product }) => `
        <article class="cart-item">
            <a href="detail.html?id=${id}" class="cart-thumb">
                <img src="${product.image}" alt="${product.name}">
            </a>

            <div class="cart-info">
                <span class="cart-category">${productCategoryNames[product.category]}</span>
                <h3><a href="detail.html?id=${id}">${product.name}</a></h3>
                <p>${formatPrice(product.price)}</p>
            </div>

            <div class="cart-stepper">
                <button type="button" aria-label="Giảm số lượng" ${quantity <= 1 ? "disabled" : ""}
                    onclick="changeQuantity(${id}, ${quantity - 1})">−</button>
                <input type="number" min="1" max="99" value="${quantity}" aria-label="Số lượng"
                    onchange="changeQuantity(${id}, this.value)">
                <button type="button" aria-label="Tăng số lượng" ${quantity >= 99 ? "disabled" : ""}
                    onclick="changeQuantity(${id}, ${quantity + 1})">+</button>
            </div>

            <div class="cart-line">
                <strong>${formatPrice(product.price * quantity)}</strong>
                <button type="button" class="remove-cart" onclick="removeCartItem(${id})">Xóa</button>
            </div>
        </article>
    `).join("") + `<a href="products.html" class="cart-continue">← Tiếp tục mua sắm</a>`;

    cartSummaryContainer.innerHTML = `
        <div class="cart-summary">
            <h2>Tóm tắt đơn hàng</h2>

            <div class="ship-meter">
                <p>${total >= freeFrom
                    ? "Đơn hàng được <strong>miễn phí vận chuyển</strong>"
                    : `Mua thêm <strong>${formatPrice(freeFrom - total)}</strong> để được miễn phí vận chuyển`}</p>
                <div class="ship-track">
                    <div class="ship-fill" style="width: ${percent}%"></div>
                    <span style="left: ${percent}%" aria-hidden="true">🐟</span>
                </div>
            </div>

            <div class="summary-row"><span>Số lượng</span><span>${count} sản phẩm</span></div>
            <div class="summary-row summary-total"><span>Tạm tính</span><span class="cart-total">${formatPrice(total)}</span></div>

            <a href="checkout.html" class="checkout-button">Đặt hàng</a>
        </div>
    `;
}

// Thay đổi số lượng
function changeQuantity(id, quantity) {

    quantity = Number(quantity);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        alert("Số lượng phải từ 1 đến 99!");
        displayCart();
        return;
    }

    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity = quantity;
    }

    saveCart();
    updateCartCount();
    displayCart();
}

// Xóa sản phẩm
function removeCartItem(id) {

    if (!confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
        return;
    }

    cart = cart.filter(item => item.id !== id);

    saveCart();
    updateCartCount();
    displayCart();
}

displayCart();

// TRANG THANH TOÁN VÀ ĐẶT HÀNG

const checkoutForm = document.getElementById("checkout-form");
const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");
const checkoutMessage = document.getElementById("checkout-message");
const checkoutFormBox = document.querySelector(".checkout-form-box");
const checkoutLayout = document.querySelector(".checkout-layout");

function displayCheckout() {

    if (!checkoutItems || !checkoutTotal) {
        return;
    }

    if (cart.length === 0) {
        checkoutItems.innerHTML = `
            <p class="checkout-empty">
                Giỏ hàng đang trống. Vui lòng chọn sản phẩm trước khi đặt hàng.
            </p>
            <a href="products.html">Quay lại mua sắm</a>
        `;

        checkoutTotal.innerHTML = "";

        if (checkoutFormBox) {
            checkoutFormBox.hidden = true;
        }

        if (checkoutLayout) {
            checkoutLayout.classList.add("checkout-layout-empty");
        }

        return;
    }

    let total = 0;
    checkoutItems.innerHTML = "";

    cart.forEach(item => {

        const product = products.find(
            product => product.id === item.id
        );

        if (!product) return;

        const itemTotal = product.price * item.quantity;
        total += itemTotal;

        checkoutItems.innerHTML += `
            <div class="checkout-product">
                <div>
                    ${product.icon} ${product.name}
                    <br>
                    <small>Số lượng: ${item.quantity}</small>
                </div>

                <div class="checkout-product-price">
                    ${formatPrice(itemTotal)}
                </div>
            </div>
        `;
    });

    checkoutTotal.innerHTML = `
        <div class="checkout-final-total">
            <span>Tổng tiền:</span>
            <span>${formatPrice(total)}</span>
        </div>
    `;
}

if (checkoutForm) {

    displayCheckout();

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Giỏ hàng đang trống!");
            return;
        }

        const customerName =
            document.getElementById("customer-name").value.trim();

        const customerPhone =
            document.getElementById("customer-phone").value.trim();

        const customerAddress =
            document.getElementById("customer-address").value.trim();

        const customerNote =
            document.getElementById("customer-note").value.trim();

        const paymentMethod =
            document.querySelector('input[name="payment"]:checked').value;

        if (!customerName || !customerPhone || !customerAddress) {
            alert("Vui lòng điền đầy đủ thông tin nhận hàng!");
            return;
        }

        const orderItems = cart.map(item => {

            const product = products.find(
                product => product.id === item.id
            );

            if (!product) return null;

            return {
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: item.quantity
            };

        }).filter(item => item !== null);

        if (orderItems.length === 0) {
            alert("Không tìm thấy sản phẩm hợp lệ trong giỏ hàng!");
            return;
        }

        const total = orderItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        const order = {
            orderId: "FS" + Date.now(),
            customerName: customerName,
            customerPhone: customerPhone,
            customerAddress: customerAddress,
            customerNote: customerNote,
            paymentMethod: paymentMethod,
            items: orderItems,
            total: total,
            createdAt: new Date().toLocaleString("vi-VN")
        };

        // Lưu đơn hàng trên trình duyệt
        const orders = JSON.parse(
            localStorage.getItem("fishingOrders") || "[]"
        );

        orders.push(order);

        localStorage.setItem(
            "fishingOrders",
            JSON.stringify(orders)
        );

        // Xóa giỏ hàng sau khi đặt hàng thành công
        cart = [];

        saveCart();
        updateCartCount();

        checkoutForm.style.display = "none";

        document.querySelector(".checkout-summary-box").style.display = "none";

        checkoutMessage.innerHTML = `
            <div class="order-success">
                <h2>HOÀN TẤT DEMO ĐẶT HÀNG</h2>

                <p>Đây chỉ là thao tác mô phỏng trên trình duyệt, chưa gửi đơn hàng đến Fishing Store.</p>

                <p>Mã tham khảo cục bộ: <strong>${order.orderId}</strong></p>

                <p>Tổng tiền: <strong>${formatPrice(order.total)}</strong></p>

                <p>Chưa có thanh toán nào được xử lý. Dữ liệu demo chỉ được lưu trong trình duyệt này.</p>

                <a href="index.html">QUAY VỀ TRANG CHỦ</a>
            </div>
        `;

    });
}




// MENU TRÊN ĐIỆN THOẠI
const menuToggle = document.querySelector(".menu-toggle");

if (menuToggle) {
    const menu = document.querySelector(".menu");

    function setMenu(open) {
        menu.classList.toggle("open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
    }

    menuToggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
    menu.addEventListener("click", () => setMenu(false));
}

// FORM LIÊN HỆ (chưa có máy chủ nên chưa gửi đi)
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();
        document.getElementById("contact-message").textContent =
            "Thông tin hợp lệ, nhưng biểu mẫu chưa kết nối máy chủ nên lời nhắn chưa được gửi.";
    });
}
