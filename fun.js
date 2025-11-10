let myproduct = [
  { id:"staticBackdrop1", caption:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است", image2:"./images/imageye___-_imgi_45_product-modern-chair-2-400x496.jpg", image:"./images/imageye___-_imgi_6_product-modern-chair-400x496.jpg", card_title:"چهارپایه فلزی مدرن", price:226000 },
  { id:"staticBackdrop2", caption:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است", image2:"./images/imageye___-_imgi_46_product-voyage-black-3-400x496.jpg", image:"./images/imageye___-_imgi_7_product-voyage-black-400x496.jpg", card_title:"تی‌شرت مردانه طرح دار", price:100000 },
  { id:"staticBackdrop3", caption:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است", image2:"./images/imageye___-_imgi_47_product-hmm-scissors-3-400x496.jpg", image:"./images/imageye___-_imgi_8_product-hmm-scissors-400x496.jpg", card_title:"قیچی فلزی خیاطی", price:250000 },
  { id:"staticBackdrop4", caption:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است", image2:"./images/imageye___-_imgi_48_product-pendant-2-400x496.jpg", image:"./images/imageye___-_imgi_9_product-pendant-400x496.jpg", card_title:"چراغ سقفی مدرن", price:390000 },
  { id:"staticBackdrop5", caption:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است", image2:"./images/imageye___-_imgi_49_product-journal-paper-2-400x496.jpg", image:"./images/imageye___-_imgi_10_product-journal-paper-400x496.jpg", card_title:"دفترچه یادداشت سیمی", price:50000 },
  { id:"staticBackdrop6", caption:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است", image2:"./images/imageye___-_imgi_50_product-houndstooth-jacket-5-400x496.jpg", image:"./images/imageye___-_imgi_11_product-houndstooth-jacket-400x496.jpg", card_title:"ژاکت مجلسی زنانه", price:680000 },
  { id:"staticBackdrop7", caption:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است", image2:"./images/imageye___-_imgi_51_product-iphone-case-3-400x496.jpg", image:"./images/imageye___-_imgi_12_product-iphone-case-400x496.jpg", card_title:"کاور گوشی آیفون چرمی", price:900000 },
  { id:"staticBackdrop8", caption:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است", image2:"./images/imageye___-_imgi_52_product-evolution-sneakers-5-400x496.jpg", image:"./images/imageye___-_imgi_25_product-evolution-sneakers-600x744.jpg", card_title:"کفش ورزشی پیاده‌روی", price:1580000 },
  { id:"staticBackdrop9", caption:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است", image2:"./images/imageye___-_imgi_53_product-baseball-cap-4-400x496.jpg", image:"./images/imageye___-_imgi_26_product-baseball-cap-600x744.jpg", card_title:"کلاه بیسبال طرح کوهستان", price:270000 },
  { id:"staticBackdrop10", caption:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است", image2:"./images/imageye___-_imgi_54_product-dishwashing-brush-2-400x496.jpg", image:"./images/imageye___-_imgi_27_product-dishwashing-brush-600x744.jpg", card_title:"برس شستشوی ظروف", price:80000 },
  { id:"staticBackdrop11", caption:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است", image2:"./images/imageye___-_imgi_55_product-logo-jersey-tshirt-5-400x496.jpg", image:"./images/imageye___-_imgi_28_product-logo-jersey-tshirt-600x744.jpg", card_title:"تی‌شرت مردانه تک‌رنگ", price:360000 },
  { id:"staticBackdrop12", caption:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است", image2:"./images/imageye___-_imgi_49_product-journal-paper-2-400x496.jpg", image:"./images/imageye___-_imgi_123_product-kitchen-book-825x1024.jpg", card_title:"کتاب آشپزخانه", price:40000 },
];

let sec2 = document.querySelector(".sec3");

// ---------- رندر کارت‌ها و مودال‌ها ----------
myproduct.forEach((e, i) => {
  sec2.innerHTML += `
    <div class="card col-xl-3 col-lg-4 col-md-6 border-0 card-hover position-relative p-2">
      <i class="fa-solid fa-cart-plus fast-shop fast-shopi pointer position-absolute" data-index="${i}" style="color: #030303;"></i>
      <i class="fa-regular fa-eye fast-see pointer position-absolute" data-bs-toggle="modal" data-bs-target="#${e.id}" style="color: #000000;"></i>

      <!-- Modal -->
      <div class="modal fade" id="${e.id}" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog1">
          <div class="modal-content mymodal">
            <div class="modal-body p-0">
              <div class="row">
                <div class="col-xl-6">
                  <div id="carousel${i}" class="carousel slide" data-bs-ride="carousel">
                    <div class="carousel-inner">
                      <div class="carousel-item active">
                        <img src="${e.image}" class="d-block w-100" alt="${e.card_title}">
                      </div>
                      <div class="carousel-item">
                        <img src="${e.image2}" class="d-block w-100" alt="${e.card_title}">
                      </div>
                    </div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#carousel${i}" data-bs-slide="prev">
                      <span class="carousel-control-prev-icon carousel-button" aria-hidden="true"></span>
                      <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#carousel${i}" data-bs-slide="next">
                      <span class="carousel-control-next-icon carousel-button" aria-hidden="true"></span>
                      <span class="visually-hidden">Next</span>
                    </button>
                  </div>
                </div>
                <div class="col-xl-6">
                  <div class="w-100 d-flex justify-content-end p-2">
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                  </div>
                  <div class="p-2">
                    <p class="h5">${e.card_title}</p>
                    <p class="h5 text-danger">${e.price} تومان</p>
                    <p class="text-justify">${e.caption}</p>
                    <button class="btn btn-success fast-shop w-100">افزودن به سبد خرید</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <img src="${e.image}" class="card-img-top" alt="${e.card_title}">
      <div class="card-body text-center">
        <h5 class="card-title">${e.card_title}</h5>
        <p class="card-text text-danger h5">${e.price} تومان</p>
      </div>
    </div>
  `;
});

// ---------- هدر واکنش‌گرا ----------
window.addEventListener("scroll", function () {
  let header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.classList.add("scrolled", "header-scroled");
    document.querySelector(".logo").innerHTML = `<img src="./images/logo-dark.svg" alt="لوگو">`;
    document.querySelector(".fa-bars").classList.add("text-dark")
    
  } else {
    header.classList.remove("scrolled", "header-scroled");
    header.classList.add("p-4");
    document.querySelector(".logo").innerHTML = `<img src="./images/logo-light.svg" alt="لوگو">`;
    document.querySelector(".fa-bars").classList.remove("text-dark")
  }
});

// ---------- سبد خرید ----------
let shopsec = document.querySelector(".shopcart");
let badge = document.querySelectorAll(".badge");

let myshopcart = [];

function renderCart() {
  shopsec.innerHTML = "";
  let sum = 0;
  let sumsec = document.querySelector(".sumsec");

  if (myshopcart.length === 0) {
    shopsec.innerHTML = `<div class="row border-bottom p-2"><h3>سبد خرید شما خالی است!</h3></div>`;
    sumsec.innerHTML = "";
    badge.forEach(b => b.innerText = 0);
    return;
  }

  myshopcart.forEach((item, i) => {
    sum += item.price * item.qty;
    shopsec.innerHTML += `
      <div class="row border-bottom p-2 gap-3">
        <div class="col-xl-3 col-3">
          <img src="${item.image}" class="w-100 rounded-2" alt="">
        </div>
        <div class="col-xl-9 col-8 ">
          <a href="#" class="nav-link text-black">${item.card_title}</a>
          <p class="text-danger">${item.price} تومان</p>
          <div class="form-group row gap-2">
            <input type="number" class="custom-number-input col-xl-5 col-5 qty-input" min="1" max="100" step="1" value="${item.qty}" data-index="${i}">
            <button class="btn deletep btn-danger col-xl-3 col-3" data-index="${i}">حذف</button>
          </div>
        </div>
      </div>
    `;
  });

  sumsec.innerHTML = `<h4 class="sum">جمع سبد خرید شما: ${sum} تومان</h4>`;
  badge.forEach(b => b.innerText = myshopcart.length);

  // حذف محصول
  document.querySelectorAll(".deletep").forEach(btn => {
    btn.addEventListener("click", function () {
      let index = parseInt(btn.getAttribute("data-index"));
      myshopcart.splice(index, 1);
      renderCart();
    });
  });

  // تغییر تعداد
  document.querySelectorAll(".qty-input").forEach(input => {
    input.addEventListener("change", function () {
      let index = parseInt(this.getAttribute("data-index"));
      let newQty = parseInt(this.value);
      if (newQty > 0) myshopcart[index].qty = newQty;
      renderCart();
    });
  });
}

// ---------- افزودن محصول با Event Delegation ----------
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("fast-shop")) {
    let card = e.target.closest(".card");
    let modal = e.target.closest(".modal");
    let searchItem = e.target.closest(".col-xl-2, .col-lg-3, .col-md-4, .col-sm-6");

    let title =
      card?.querySelector(".card-title")?.innerText ||
      modal?.querySelector(".h5")?.innerText ||
      searchItem?.querySelector("p")?.innerText;

    if (!title) return;

    let product = myproduct.find(p => p.card_title === title);
    if (product) {
      let existing = myshopcart.find(item => item.id === product.id);
      if (existing) existing.qty++;
      else myshopcart.push({ ...product, qty: 1 });
      renderCart();
    }
  }
});

// ---------- رندر اولیه سبد خرید ----------
renderCart();

// ---------- سرچ (case-insensitive) ----------
let search_input = document.querySelector(".search-input");
let search_result = document.querySelector(".search-result");

search_input.addEventListener("input", function () {
  let value = this.value.trim().toLowerCase();
  search_result.innerHTML = "";

  if (!value) return;

  let filtered = myproduct.filter(p =>
    p.card_title.toLowerCase().includes(value) ||
    p.caption.toLowerCase().includes(value)
  );

  if (filtered.length === 0) {
    search_result.innerHTML = `<p class="text-center text-muted">موردی یافت نشد!</p>`;
    return;
  }

  filtered.forEach(item => {
    search_result.insertAdjacentHTML("beforeend", `
      <div class="col-xl-2 col-lg-3 col-md-4 col-sm-6 p-2">
        <img src="${item.image}" class="w-100 rounded-3" alt="${item.card_title}">
        <p class="text-center mt-2">${item.card_title}</p>
        <p class="text-center mt-2 text-danger">${item.price} تومان</p>
        <button class="btn btn-success fast-shop w-100">افزودن به سبد خرید</button>
      </div>
    `);
  });
});
