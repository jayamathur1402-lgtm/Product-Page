let cart = []
let wishlist = []
const price = 2999;
let selectedSize = null;

/*image change*/
function changeImage(){
    document.getElementById("mainImage").src = Image.src
}

/*Size Selection*/

const sizeButtons =  document.querySelectorAll("size-btn");

sizeButtons.forEach(button => {
    button.addEventListener("click", function(){
        sizeButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");
        selectedSize = this.innerText;
    });
});

/*Quantity*/
function increaseQty(){
    let qty = document.getElementById("qty")
    qty.value = parseInt(qty.value) + 1;
}

function decreaseQty(){
    let qty = document.getElementById("qty")
    if(qty > 1){
        qty.value = parseInt(qty.value) - 1;
    }
}

/*Add To Cart*/
function addToCart(){
    if(!selectedSize){
        alert("Please select a Size")
        return;
    }
    let qty = document.getElementById("qty")

    cart.push({
        name: "Premium Sneakers",
        size: selectedSize,
        qty: qty,
        total : qty * price
    });

    updateCart()
        document.getElementById("cartPanel").classList.add("active")
    }

/*Update Cart*/
function updateCart(){
    let cartItems = document.getElementById("cartItem");
    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        cartItems.innerHTML += `
        <div class="cart-item">
        <p><strong>${item.name}</strong></p>
        <p>Size: ${item.size}</p>
        <p>Qty: ${item.qty}</p>
        <p>total: ${item.total}</p>
        <button onclick="removeFromcart"(${index})">Remove</button>
        </div>
        `;
    })
}
/*Remove from cart*/
function removeFromcart(){
    cart.splice(0,1)
    updateCart()
}

/*Close Cart*/
function closeCart(){
    document.getElementById("cartPanel").classList.remove("active");
}

/*WishList*/
function addToWishlist(){
    wishlist.push("Premium Sneakers")
    updateWishlist();
    document.getElementById("wishlistPanel").classList.add("active")
}

function updateWishlist(){
    let wishlistItem = document.getElementById("wishlistitem");
    wishlistItem.innerHTML = "";

    wishlist.forEach((item, index) => {
        wishlistItem.innerHTML +=`
        <div class="cart-item">
        <p>${item}</p>
        <button onclick="removeFromWishlist(${index})">Remove</button>
        </div>
        `;
    })
}

function removeFromWishlist(index){
 wishlist.splice(index,1);
 updateWishlist()
}
function closeWishlist(){
    document.getElementById("wishlistPanel").classList.remove("active")
}