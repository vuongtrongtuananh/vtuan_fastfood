import { db } from "./firebase-config.js";

import {
  collection,
  getDocs,
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

const containers = {
  uudai: document.getElementById("uudai-list"),
  monmoi: document.getElementById("monmoi-list"),
  combo1nguoi: document.getElementById("combo1nguoi-list"),
  combonhom: document.getElementById("combonhom-list"),
  garan: document.getElementById("garan-list"),
  burger: document.getElementById("burger-list"),
  thucannhe: document.getElementById("thucannhe-list"),
  douong: document.getElementById("douong-list"),
};

async function loadProducts() {
  try {
    const querySnapshot = await getDocs(collection(db, "products"));
    console.log("Số sản phẩm:", querySnapshot.size);
    querySnapshot.forEach((doc) => {
      const product = doc.data();

      console.log(product.name);
      console.log(product.category);
      console.log(doc.id, product);
    });

    const htmlByCategory = {
      uudai: "",
      monmoi: "",
      combo1nguoi: "",
      combonhom: "",
      garan: "",
      burger: "",
      thucannhe: "",
      douong: "",
    };

    querySnapshot.forEach((doc) => {
      const product = doc.data();

      const card = `
      
      <div class="col-12 col-md-6 col-lg-3">

        <div class="card h-100 product-card">

          <div class="product-img-container">

            <div class="price-tag-on-img">
              ${product.price.toLocaleString()}đ
            </div>

            <img
            src="${product.image}"
            class="card-img-top product-img product-detail-link"
            alt="${product.name}"
            data-id="${doc.id}"
          >

          </div>

         <div class="card-body d-flex flex-column">

          <h6 class="fw-bold product-title">
          ${product.name}
          </h6>

          <p class="small text-muted product-description">
          ${product.description}
          </p>

          <div class="mt-auto">
          <button class="btn btn-add-cart w-100">
          Thêm
          </button>
        </div>

</div>

        </div>

      </div>

      `;

      if (htmlByCategory[product.category] !== undefined) {
        htmlByCategory[product.category] += card;
      }
    });

    for (const category in containers) {
      containers[category].innerHTML = htmlByCategory[category];
    }
    document.querySelectorAll(".product-detail-link").forEach((img) => {
    img.addEventListener("click", () => {

    const id = img.dataset.id;

    window.location.href = `product-detail.html?id=${id}`;

  });
});
  } catch (error) {
    console.log(error);
  }
}

loadProducts();
