
// 1. Define the cartItem “class” / factory

class CartItem {
  constructor(name, price, quantity = 1) {
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }
  
  // 2. Method to compute total cost of this item
  getTotal() {
    return this.price * this.quantity;
  }
}

// 3. Create an array with at least 3 cart items
const cart = [
  new CartItem("T-shirt", 20.0, 2),
  new CartItem("Jeans", 40.0, 1),
  new CartItem("Sneakers", 60.0, 1),
  // you can add more if you like
];

// 4. Function to compute the total cost of all items in the cart
function getCartTotal(cartItems) {
  return cartItems.reduce((sum, item) => {
    return sum + item.getTotal();
  }, 0);
}

// Example usage:
console.log("Cart items and totals:");
cart.forEach(item => {
  console.log(`${item.name}: $${item.price} × ${item.quantity} = $${item.getTotal()}`);
});

const total = getCartTotal(cart);
console.log("Cart total:", total);
