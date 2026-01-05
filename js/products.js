// Product list
const products = [
  {
    id: 1,
    title: "Jordan",
    type: "Brand new one",
    image: "images/img-one.jpg",
    price: 30,
  },
  {
    id: 2,
    title: "Chelsea boat",
    type: "Brand new one",
    image: "images/img-two.jpg",
    price: 20,
  },
  {
    id: 3,
    title: "Jordan retro",
    type: "Brand new one",
    image: "images/img-three.jpg",
    price: 35,
  },
  {
    id: 4,
    title: "Air Force",
    type: "Brand new one",
    image: "images/img-four.jpg",
    price: 35,
  },
];

// Selecting parent element (only present on products listing page)
const parent = document.querySelector("#parent");

// Render helper to display a list of products
function renderProducts(list) {
  if (!parent) {
    return;
  }
  parent.innerHTML = list
    .map(
      (p) => `
      <div class="bg-gray-800 border-l-4 border-pink-500 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow" data-aos="fade-up" data-aos-delay="100">
        <div class="bg-gray-700 h-64 flex items-center justify-center relative">
          <img src="${p.image}" alt="${p.title}" class="h-full w-full object-cover" />
          <button class="absolute top-4 right-4 text-pink-400 hover:text-pink-300">
            <i class="far fa-heart text-xl"></i>
          </button>
        </div>
        <div class="p-4">
          <p class="text-gray-400 text-sm mb-1">${p.type}</p>
          <h3 class="font-bold text-lg mb-2">${p.title}</h3>
          <p class="text-pink-400 text-xl font-bold">$${p.price}</p>
          <a onclick="selectProduct(${p.id})" href="product-details.html" class="mt-4 inline-block w-full text-center bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg transition">View Details</a>
        </div>
      </div>
    `
    )
    .join("");
}

// Save selected product and let the anchor navigate to details page
function selectProduct(id) {
  const product = products.find((p) => p.id === id);
  if (product) localStorage.setItem("selectedProduct", JSON.stringify(product));
}

// Render product grid only if parent exists
const input = document.querySelector("#search");
let filteredProducts = [];
input &&
  input.addEventListener("input", (e) => {
    const searchedItem = e.target.value.toLowerCase();
    filteredProducts = products.filter(
      (product) =>
        product.title.toLowerCase().includes(searchedItem) ||
        product.type.toLowerCase().includes(searchedItem)
    );
    renderProducts(filteredProducts);
  });

// Render all products initially (so products show before any filtering)
if (parent) renderProducts(products);

// the product details page logic:
// Populate product details page from localStorage if elements exist
const detailsTitle = document.querySelector("#title");
const detailsPrice = document.querySelector("#price");
const detailsImg = document.querySelector("#img");

if (detailsTitle || detailsPrice || detailsImg) {
  const saved = localStorage.getItem("selectedProduct");
  if (saved) {
    try {
      const prod = JSON.parse(saved);
      if (detailsTitle && prod.title) detailsTitle.textContent = prod.title;
      if (detailsPrice && typeof prod.price !== "undefined")
        detailsPrice.textContent = `$${prod.price}`;
      if (detailsImg && prod.image) detailsImg.src = prod.image;
    } catch (e) {
      console.error(e);
    }
  }
}

//select size functionality :
const sizeHolder = document.querySelector("#size-holder");
const sizes = sizeHolder.querySelectorAll("button");
console.log(sizes);
sizes.forEach((size) => {
  size.addEventListener("click", () => {
    size.classList.remove("border-gray-500");
    size.classList.add("border-pink-500");
  });
});

// alert model functionality :
const modal = document.getElementById("alertModal");
const okBtn = document.getElementById("okBtn");
const cancelBtn = document.getElementById("cancelBtn");
const modalTitle = document.querySelector("#modal-title");
const modalPrice = document.querySelector("#modal-price");
console.log(modalTitle);
// Show alert
function showAlert() {
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

const db = localStorage.getItem("selectedProduct");
console.log(db);
if (db) {
  try {
    const data = JSON.parse(db);
    if (modalTitle || modalPrice) {
      modalTitle.textContent = `${data.title}`;
      modalPrice.textContent = `$${data.price}`;
    }
  } catch (error) {
    console.error(error);
  }
}

// OK → redirect
okBtn.addEventListener("click", () => {
  window.location.href = "/products.html";
});

// Cancel → close modal
cancelBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
});
