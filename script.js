// =========================
// PRODUCTS DATA
// =========================

const products = [
{
id:1,
name:"Fresh Apples",
price:350,
weight:"1 KG"
},
{
id:2,
name:"Potatoes",
price:120,
weight:"1 KG"
},
{
id:3,
name:"Tomatoes",
price:180,
weight:"1 KG"
},
{
id:4,
name:"Basmati Rice",
price:450,
weight:"1 KG"
},
{
id:5,
name:"Milk Pack",
price:280,
weight:"1 Litre"
},
{
id:6,
name:"Cooking Oil",
price:850,
weight:"1 Litre"
}
];

// =========================
// CART
// =========================

let cart = [];

const cartCount =
document.getElementById("cart-count");

const cartTotal =
document.getElementById("cart-total");

const cartItems =
document.getElementById("cart-items");

// =========================
// ADD TO CART
// =========================

function addToCart(name, price)
{

const existing =
cart.find(item => item.name === name);

if(existing)
{
existing.quantity++;
}
else
{
cart.push({
name:name,
price:price,
quantity:1
});
}

updateCart();

}

// =========================
// UPDATE CART
// =========================

function updateCart()
{

cartItems.innerHTML = "";

let total = 0;
let count = 0;

cart.forEach((item,index)=>{

total += item.price * item.quantity;
count += item.quantity;

cartItems.innerHTML += `

<div class="cart-item">

<div>

<h4>${item.name}</h4>

<p>
Rs. ${item.price}
</p>

<p>

<button
onclick="decreaseQty(${index})">

-

</button>

${item.quantity}

<button
onclick="increaseQty(${index})">

+

</button>

</p>

</div>

<div>

<button
onclick="removeItem(${index})">

❌

</button>

</div>

</div>

`;

});

cartTotal.innerText = total;
cartCount.innerText = count;

}

// =========================
// INCREASE QUANTITY
// =========================

function increaseQty(index)
{
cart[index].quantity++;
updateCart();
}

// =========================
// DECREASE QUANTITY
// =========================

function decreaseQty(index)
{

if(cart[index].quantity > 1)
{
cart[index].quantity--;
}
else
{
cart.splice(index,1);
}

updateCart();

}

// =========================
// REMOVE ITEM
// =========================

function removeItem(index)
{
cart.splice(index,1);
updateCart();
}

// =========================
// CART SIDEBAR
// =========================

const cartButton =
document.getElementById("cart-btn");

const cartSidebar =
document.getElementById("cart-sidebar");

cartButton.addEventListener(
"click",
()=>{
cartSidebar.classList.toggle("active");
}
);

// =========================
// SEARCH PRODUCTS
// =========================

const searchInput =
document.getElementById("search");

if(searchInput)
{

searchInput.addEventListener(
"keyup",
function(){

let filter =
this.value.toLowerCase();

let cards =
document.querySelectorAll(
".product-card"
);

cards.forEach(card=>{

let title =
card.querySelector("h3")
.innerText
.toLowerCase();

if(title.includes(filter))
{
card.style.display="block";
}
else
{
card.style.display="none";
}

});

});

}

// =========================
// CHECKOUT
// =========================

const form =
document.querySelector("form");

if(form)
{

form.addEventListener(
"submit",
function(e){

e.preventDefault();

if(cart.length===0)
{
alert(
"Your cart is empty."
);
return;
}

alert(
"Order Placed Successfully!"
);

cart = [];

updateCart();

form.reset();

}
);

}

// =========================
// WISHLIST
// =========================

let wishlist = [];

function addToWishlist(productName)
{

if(!wishlist.includes(productName))
{
wishlist.push(productName);

alert(
productName +
" added to wishlist"
);
}
else
{
alert(
"Already in wishlist"
);
}

}

// =========================
// SAVE CART
// =========================

function saveCart()
{
localStorage.setItem(
"cart",
JSON.stringify(cart)
);
}

// =========================
// LOAD CART
// =========================

function loadCart()
{

const saved =
localStorage.getItem("cart");

if(saved)
{
cart = JSON.parse(saved);
updateCart();
}

}

loadCart();

// =========================
// AUTO SAVE
// =========================

setInterval(
saveCart,
1000
);

// =========================
// CITY SELECTOR
// =========================

const citySelect =
document.querySelector("select");

if(citySelect)
{

citySelect.addEventListener(
"change",
function(){

alert(
"Delivery city changed to: "
+
this.value
);

}
);

}

// =========================
// SPECIAL OFFER
// =========================

function calculateDiscount(total)
{

if(total >= 5000)
{
return total * 0.10;
}

return 0;

}

// =========================
// GRAND TOTAL
// =========================

function getGrandTotal()
{

let total = 0;

cart.forEach(item=>{

total +=
item.price *
item.quantity;

});

const discount =
calculateDiscount(total);

return total - discount;

}

// =========================
// READY
// =========================

console.log(
"Pakistan Grocery Mart Loaded"
);