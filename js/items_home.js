fetch("products.json")
  .then((response) => response.json())
  .then((data) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let swipar_items_sale = document.querySelector("#swipar_items_sale");
    let swipar_elctronics = document.querySelector("#swipar_elctronics");
    let swipar_appliances = document.querySelector("#swipar_appliances");
    let swipar_mobiles = document.querySelector("#swipar_mobiles");

    data.forEach((product) => {
      if (product.old_price) {
        let isInCart = cart.some((cartItem) => cartItem.id === product.id);
        let parcanr_disc = Math.floor(
          ((product.old_price - product.price) / product.old_price) * 100
        );
        swipar_items_sale.innerHTML += `
         <div class="swiper-slide product">
      <span class="sale_present"> ${parcanr_disc}%</span>
      <div class="img_product">
<a href=""><img src="${product.img}" alt=""></a>
      </div><!-- img_product -->

<div class="stars">
 <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
</div><!-- stars -->
<p class="name_product"><a href="">${product.name}</a></p>

<div class="price">
<p>  <span > $${product.price}</span></p>
<p class="old_price">$ ${product.old_price}</p>
</div><!-- price -->
<div class="icons">

<span class="btn_add_cart ${isInCart ? "active" : " "}" data-id="${product.id}">
<i class="fa-solid fa-cart-shopping"></i> ${
          isInCart ? "Item in cart" : " add to cart"
        }
         
       
</span>
        <span class="icon_prodect"><i class="fa-regular fa-heart"></i></span>

</div><!-- icons -->
        
    </div><!-- swiper-slide" -->
      `;
      }
    });

    data.forEach((product) => {
      if (product.catetory == "electronics") {
        let isInCart = cart.some((cartItem) => cartItem.id === product.id);
        let product_old_price = product.old_price
          ? `<p class="old_price">$ ${product.old_price}</p>`
          : " ";

        let parcanr_disc_div = product.old_price
          ? ` <span class="sale_present"> %${Math.floor(
              ((product.old_price - product.price) / product.old_price) * 100
            )}</span>`
          : " ";

        swipar_elctronics.innerHTML += `
         <div class="swiper-slide product">
     ${parcanr_disc_div}
      <div class="img_product">
<a href=""><img src="${product.img}" alt=""></a>
      </div><!-- img_product -->

<div class="stars">
 <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
</div><!-- stars -->
<p class="name_product"><a href="">${product.name}</a></p>

<div class="price">
<p>  <span > $${product.price}</span></p>
${product_old_price}
</div><!-- price -->
<div class="icons">
<span class="btn_add_cart ${isInCart ? "active" : " "}" data-id="${product.id}">
<i class="fa-solid fa-cart-shopping"></i> ${
          isInCart ? "Item in cart" : " add to cart"
        }
         
       
</span>
        <span class="icon_prodect"><i class="fa-regular fa-heart"></i></span>

</div><!-- icons -->
        
    </div><!-- swiper-slide" -->
      `;
      }
    });

    data.forEach((product) => {
      if (product.catetory == "appliances") {
        let isInCart = cart.some((cartItem) => cartItem.id === product.id);
        let product_old_price = product.old_price
          ? `<p class="old_price">$ ${product.old_price}</p>`
          : " ";

        let parcanr_disc_div = product.old_price
          ? ` <span class="sale_present"> %${Math.floor(
              ((product.old_price - product.price) / product.old_price) * 100
            )}</span>`
          : " ";

        swipar_appliances.innerHTML += `
         <div class="swiper-slide product">
     ${parcanr_disc_div}
      <div class="img_product">
<a href=""><img src="${product.img}" alt=""></a>
      </div><!-- img_product -->

<div class="stars">
 <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
</div><!-- stars -->
<p class="name_product"><a href="">${product.name}</a></p>

<div class="price">
<p>  <span > $${product.price}</span></p>
${product_old_price}
</div><!-- price -->
<div class="icons">
<span class="btn_add_cart ${isInCart ? "active" : " "}" data-id="${product.id}">
<i class="fa-solid fa-cart-shopping"></i> ${
          isInCart ? "Item in cart" : " add to cart"
        }
         
       
</span>
        <span class="icon_prodect"><i class="fa-regular fa-heart"></i></span>

</div><!-- icons -->
        
    </div><!-- swiper-slide" -->
      `;
      }
    });

    data.forEach((product) => {
      if (product.catetory == "mobiles") {
        let isInCart = cart.some((item) => item.id === product.id);

        let product_old_price = product.old_price
          ? `<p class="old_price">$ ${product.old_price}</p>`
          : " ";

        let parcanr_disc_div = product.old_price
          ? ` <span class="sale_present"> %${Math.floor(
              ((product.old_price - product.price) / product.old_price) * 100
            )}</span>`
          : " ";

        swipar_mobiles.innerHTML += `
         <div class="swiper-slide product">
     ${parcanr_disc_div}
      <div class="img_product">
<a href=""><img src="${product.img}" alt=""></a>
      </div><!-- img_product -->

<div class="stars">
 <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
</div><!-- stars -->
<p class="name_product"><a href="">${product.name}</a></p>

<div class="price">
<p>  <span > $${product.price}</span></p>
${product_old_price}
</div><!-- price -->
<div class="icons">
<span class="btn_add_cart ${isInCart ? "active" : " "}" data-id="${product.id}">
<i class="fa-solid fa-cart-shopping"></i> ${
          isInCart ? "Item in cart" : " add to cart"
        }
         
       
</span>
        <span class="icon_prodect"><i class="fa-regular fa-heart"></i></span>

</div><!-- icons -->
        
    </div><!-- swiper-slide" -->
      `;
      }
    });
  });

////////////////////////////////////////////////////////////////
