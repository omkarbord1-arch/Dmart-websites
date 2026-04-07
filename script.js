let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Item added to cart");
}

function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item.name + " - ₹" + item.price;
        cartItems.appendChild(li);
        total += item.price;
    });

    document.getElementById("total").innerText = total;
}

if (document.getElementById("cart-items")) {
    displayCart();
}

function paymentSuccess() {
    alert("Payment Successful!");
    localStorage.removeItem("cart");
    return true;
}

function submitFeedback() {
    alert("Thank you for your feedback!");
    return true;
}