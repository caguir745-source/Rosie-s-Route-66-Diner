let cart = [];

function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    displayCart();

    alert(name + " added to your cart");
}

function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";
    cart.forEach(function(item, index) {
    total += item.price;
    cartItems.innerHTML += `
<p>
    ${item.name} - $${item.price.toFixed(2)}
    <button onclick="removeItem(${index})">Remove</button>
</p>`;
});
    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty";
    }

    document.getElementById("total").innerText =
    total.toFixed(2);
}

function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

//For cart section
function openCart() {
    document.getElementById("cart").classList.add("active");
}



function closeCart() {
    document.getElementById("cart").classList.remove("active");
}
