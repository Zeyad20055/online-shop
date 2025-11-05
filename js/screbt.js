//header
let category_nav_list = document.querySelector(".category_nav_list");
function open_categ_list() {
  category_nav_list.classList.toggle("active");
}

let cart = document.querySelector(".cart");
function open_close_cart() {
  cart.classList.toggle("active");
}

let nav_links = document.querySelector(".nav_links ");
function open_menue() {
  nav_links.classList.toggle("active");
}

fetch("products.json")
  .then((response) => response.json())
  .then((data) => {
    let addToCartbuttons = document.querySelectorAll(".btn_add_cart");

    addToCartbuttons.forEach((button) => {
      button.addEventListener("click", (event) => {
        let productid = event.currentTarget.getAttribute("data-id");

        let selectedProduct = data.find((product) => product.id == productid);
        if (!selectedProduct) {
          console.error("⚠️ المنتج غير موجود أو data-id خطأ");
          return;
        }

        addToCart(selectedProduct);

        let allmatchingButtons = document.querySelectorAll(
          `.btn_add_cart[data-id="${productid}"]`
        );
        allmatchingButtons.forEach((button) => {
          button.classList.add("active");
          button.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Item in cart`;
        });
      });
    });
  });

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ ...product, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  updataCart();
}

function updataCart() {
  let cartitemscontainer = document.querySelector("#catr_items");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let checkout_items = document.querySelector("#checkout_items");

  let items_input = document.querySelector("#items");
  let totel_priceinput = document.querySelector("#totel_price");
  let content_itemsinput = document.querySelector("#content_items");

  if (checkout_items) {
    checkout_items.innerHTML = " ";

    items_input.value = " ";
    totel_priceinput.value = " ";
    content_itemsinput.value = " ";
  }
  let totle_price = 0;
  let totle_count = 0;

  cartitemscontainer.innerHTML = "";

  cart.forEach((item, index) => {
    let tota_price_item = item.price * item.quantity;

    totle_price += tota_price_item;
    totle_count += item.quantity;
    //check out inputs
    if (checkout_items) {
      items_input.value +=
        item.name +
        " ........... $ " +
        " price: " +
        tota_price_item +
        "      ......." +
        " count: " +
        item.quantity +
        "\n";

      totel_priceinput.value = totle_price + 20;
      content_itemsinput.value = totle_count;
    }
    cartitemscontainer.innerHTML += `

         <div class="items_cart">
        <img src="${item.img}" alt="${item.name}">
        <div class="content">
          <h4>${item.name}</h4>
          <p class="price_cart">$${tota_price_item}</p>
          <div class="quantity_control">
            <button class="decrese_quantity" data-index="${index}"> -</button>
            <p class="quantity">${item.quantity}</p>
            <button class="increase_quantity" data-index="${index}"> + </button>
          </div>
          <button class="delete_item" data-index="${index}" ><i class="fa-solid fa-trash-can"></i></button>
        </div>
      </div>
    `;

    if (checkout_items) {
      checkout_items.innerHTML += `
    <div class="item_cart">
    <div class="image_name">
<img src="${item.img}" alt="">

<div class="content">
<h4> ${item.name} </h4>
<p class="price_cart">$${tota_price_item}</p>
<div class="quantity_cintrol">
 <button class="decrese_quantity" data-index="${index}"> -</button>
<span class="quantity"> ${item.quantity}  </span>
  <button class="increase_quantity" data-index="${index}"> + </button>
</div><!-- quantity_cintrol -->
</div><!-- content -->
</div><!-- image_name -->
 <button class="delete_item" data-index="${index}" ><i class="fa-solid fa-trash-can"></i></button>


</div><!-- item_cart -->`;
    }
  });

  let price_cart_total = document.querySelector(".price-cart_totel");
  let count_item_cart = document.querySelector(".count_item_cart");
  let count_item_heder = document.querySelector(".count_item_headr");

  price_cart_total.innerHTML = totle_price;
  count_item_cart.innerHTML = totle_count;
  count_item_heder.innerHTML = totle_count;
  if (checkout_items) {
    let sibtotal_checkout = document.querySelector(".sibtotal_checkout");
    let total_checkout = document.querySelector(".total_checkout");

    sibtotal_checkout.innerHTML = `${totle_price}`;
    total_checkout.innerHTML = `${totle_price + 20}`;
  }

  let decrese_quantity = document.querySelectorAll(".decrese_quantity");
  let increase_quantity = document.querySelectorAll(".increase_quantity");

  decrese_quantity.forEach((button) => {
    button.addEventListener("click", (event) => {
      let itemindex = event.target.getAttribute("data-index");
      decreseQuantity(itemindex);
    });
  });

  increase_quantity.forEach((button) => {
    button.addEventListener("click", (event) => {
      let itemindex = event.target.getAttribute("data-index");
      increaseQuantity(itemindex);
    });
  });

  let deletebuttons = document.querySelectorAll(".delete_item");
  deletebuttons.forEach((button) => {
    button.addEventListener("click", (event) => {
      let itemindex = event.target.closest("button").getAttribute("data-index");
      removeFromCart(itemindex);
    });
  });
}

function increaseQuantity(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity++;

  localStorage.setItem("cart", JSON.stringify(cart));
  updataCart();
}

function decreseQuantity(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updataCart();
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let removePrubect = cart.splice(index, 1)[0];
  localStorage.setItem("cart", JSON.stringify(cart));
  updataCart(removePrubect);
  updataButtonState(removePrubect.id);
}
function updataButtonState(productid) {
  let allmatchingButtons = document.querySelectorAll(
    `.btn_add_cart[data-id="${productid}"]`
  );
  allmatchingButtons.forEach((button) => {
    button.classList.remove("active");
    button.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Add to cart`;
  });
}
updataCart();

