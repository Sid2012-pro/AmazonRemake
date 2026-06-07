let cart = {}

const productData = {
    'ram_1': { name: '0.5 MB RAM', price: 60000, img: 'RAM.png' },
    'ram_2': { name: '0.5 MB RAM', price: 60000, img: 'RAM.png' },
    'ram_3': { name: '0.5 MB RAM', price: 60000, img: 'RAM.png' }
}

function addToCart(productId) {
    if (productId in cart) {
        cart[productId] += 1;
    } else {
        cart[productId] = 1;
    }
    updateCartImage()
    updateInterface(productId)
    renderSidebarItems()
}

function changeQty(productId, amount) {
    if (productId in cart) {
        cart[productId] += amount;
        if (cart[productId] <= 0) {
            delete cart[productId];
        }
    }
    updateCartImage()
    updateInterface(productId)
    renderSidebarItems()
}

function updateInterface(productId) {
    const tile = document.querySelector(`.product_tile[data-id="${productId}"]`);
    if (!tile) return;

    const container = tile.querySelector('.button_container');
    const qty = cart[productId] || 0;

    if (qty > 0) {
        container.innerHTML = `
            <div class="qty_selector">
                <button class="qty_btn" onclick="changeQty('${productId}', -1)">-</button>
                <span class="qty_display">${qty}</span>
                <button class="qty_btn" onclick="changeQty('${productId}', 1)">+</button>
            </div>
        `;
    } else {
        container.innerHTML = `
            <button class="add_to_cart_btn" onclick="addToCart('${productId}')">Add To Cart</button>
        `;
    }
}

function updateCartImage() {
    let cart_length = Object.values(cart).reduce((sum, qty) => sum + qty, 0)
    let cartImg = document.getElementById('cart_image')
    if (cart_length < 5) {
        cartImg.src = `cart${cart_length}.png`
    } else {
        cartImg.src = 'cart4+.png'
    }
}

function toggleSidebar() {
    document.getElementById('cart_sidebar').classList.toggle('active');
    document.getElementById('sidebar_overlay').classList.toggle('active');
}

function renderSidebarItems() {
    const container = document.getElementById('sidebar_items');
    container.innerHTML = '';

    const keys = Object.keys(cart);
    if (keys.length === 0) {
        container.innerHTML = '<p class="empty_message">YOUR CART IS EMPTY</p>';
        return;
    }

    keys.forEach(id => {
        const item = productData[id];
        const qty = cart[id];
        if (!item) return;

        const itemEl = document.createElement('div');
        itemEl.classList.add('sidebar_item');
        itemEl.innerHTML = `
            <img src="${item.img}">
            <div class="sidebar_item_details">
                <p>${item.name}</p>
                <p>QTY: ${qty}</p>
                <p>PRICE: $${(item.price * qty).toLocaleString()}</p>
            </div>
        `;
        container.appendChild(itemEl);
    });
}

renderSidebarItems();