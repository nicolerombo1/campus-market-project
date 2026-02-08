// ===== Sample Product Data =====
const products = [
  { name: "Calculus I Textbook", category: "textbooks", price: 1200 },
  { name: "Physics Textbook", category: "textbooks", price: 1400 },
  { name: "HP Laptop", category: "electronics", price: 25000 },
  { name: "Samsung Phone", category: "electronics", price: 15000 },
  { name: "Study Desk", category: "furniture", price: 4500 },
  { name: "Office Chair", category: "furniture", price: 3200 },
  { name: "Backpack", category: "personal", price: 2000 },
  { name: "Desk Lamp", category: "personal", price: 1500 }
];

function displayProducts(productList) {
  const container = document.getElementById("productsContainer");
  if (!container) {
    return;
  }

  container.innerHTML = "";

  productList.forEach(function (product) {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const title = document.createElement("h4");
    title.textContent = product.name;

    const category = document.createElement("p");
    category.textContent = "Category: " + product.category;

    const price = document.createElement("p");
    price.textContent = "Price: KES " + product.price;

    const button = document.createElement("button");
    button.textContent = "View";

    card.appendChild(title);
    card.appendChild(category);
    card.appendChild(price);
    card.appendChild(button);

    container.appendChild(card);
  });
}

function filterProducts() {
  const searchEl = document.getElementById("searchInput");
  const categoryEl = document.getElementById("categoryFilter");

  if (!searchEl || !categoryEl) {
    return;
  }

  const searchValue = searchEl.value.toLowerCase();
  const selectedCategory = categoryEl.value;

  const filteredProducts = products.filter(function (product) {
    const matchesSearch = product.name.toLowerCase().includes(searchValue);
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  displayProducts(filteredProducts);
}

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

if (searchInput && categoryFilter) {
  displayProducts(products);
  searchInput.addEventListener("input", filterProducts);
  categoryFilter.addEventListener("change", filterProducts);
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const role = document.getElementById("role").value;
    const password = document.getElementById("password").value;

    if (name === "" || email === "" || role === "" || password.length < 6) {
      alert("Please fill in all fields correctly.");
      return;
    }

    localStorage.setItem("campusUser", name);
    alert("Registration successful! Welcome, " + name);
    registerForm.reset();
  });
}

const storedUser = localStorage.getItem("campusUser");
if (storedUser) {
  console.log("Welcome back, " + storedUser);
}
