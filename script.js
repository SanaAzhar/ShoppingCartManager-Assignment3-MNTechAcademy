
// Array to store products
let cart = [];

// Select HTML elements
let input = document.getElementById("additem");
let cartList = document.getElementById("cartList");
let totalItems = document.getElementById("totalItems");
let emptyMessage = document.getElementById("emptyMessage");

// Function to add product
function addproduct() {
  let product = input.value.trim();

  // Empty validation
  if (product === "") {
    alert("Please enter a product name.");
    return;
  }

  // Duplicate product validation 
  if (cart.includes(product)) {
    alert("This product is already in your cart.");
    return;
  }

  // Add product to array
  cart.push(product);

  // Clear input
  input.value = "";

  // Refresh cart
  displayCart();
}


// Function to display products
function displayCart() {

  // Remove old list
  cartList.innerHTML = "";

  // Update total items
  totalItems.textContent = cart.length;

  // Show/Hide empty message
  if (cart.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }


  // Display all products
  for (let i = 0; i < cart.length; i++) {
   
    let li = document.createElement("li");

    let productName = document.createElement("span");
    productName.innerHTML = ` ${cart[i]}`;

    // Create remove button
    let removeBtn = document.createElement("button");
    removeBtn.innerHTML = `<i class="fa-solid fa-trash"></i> Remove`;

    // Remove product when button clicked
    removeBtn.onclick = function () {
      removeProduct(i);
    };

    // Add elements inside li
    li.appendChild(productName);
    li.appendChild(removeBtn);

    // Add li inside ul
    cartList.appendChild(li);
  }
}

// Function to remove product
function removeProduct(index) {
  cart.splice(index, 1);

  displayCart();
}
