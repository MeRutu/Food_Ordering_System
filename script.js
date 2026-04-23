let cart = [];

function addToCart(item) {
    cart.push(item);
    displayCart();
}

function displayCart() {
    let cartList = document.getElementById("cart-items");
    cartList.innerHTML = "";

    cart.forEach(function(item) {
        let li = document.createElement("li");
        li.textContent = item;
        cartList.appendChild(li);
    });
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Cart is empty!");
    } else {
        alert("Order placed successfully!");
        cart = [];
        displayCart();
    }
}