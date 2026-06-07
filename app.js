let cart = {}

function addToCart(productId) {
    if (productId in cart) {
        cart[productId] += 1;
    } else {
        cart[productId] = 1;
    }
    updateCartImage()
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