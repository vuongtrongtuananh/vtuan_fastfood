import { db } from "./firebase-config.js";

import {
  doc,
  getDoc,
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

const params = new URLSearchParams(
  window.location.search
);

const productId = params.get("id");

async function loadProduct() {
  try {

    const docRef = doc(
      db,
      "products",
      productId
    );

    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {

      document.getElementById(
        "product-detail"
      ).innerHTML = `
        <h2 class="text-center text-danger">
          Không tìm thấy sản phẩm
        </h2>
      `;

      return;
    }

    const product = docSnap.data();

    document.getElementById(
      "product-name"
    ).textContent = product.name;

    document.getElementById(
      "breadcrumb-name"
    ).textContent = product.name;

    document.getElementById(
      "product-description"
    ).textContent =
      product.description;

    document.getElementById(
      "product-image"
    ).src =
      product.image;

    document.getElementById(
      "product-price"
    ).innerHTML =
      `${product.price.toLocaleString()}<span>đ</span>`;

  } catch (error) {

    console.log(error);

  }
}

loadProduct();