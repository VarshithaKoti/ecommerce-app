/* ================= API ================= */
const API = "http://localhost:5000/api/products";


/* ================= GET TOKEN ================= */
function getToken() {

  return localStorage.getItem("token");
}


/* ================= CHECK ADMIN ================= */
function isAdmin() {

  const token = getToken();

  if (!token) return false;

  try {

    const payload =
      JSON.parse(
        atob(token.split(".")[1])
      );

    return payload.role === "admin";

  } catch (err) {

    return false;
  }
}


/* ================= LOAD PRODUCTS ================= */
async function loadProducts() {

  try {

    const container =
      document.getElementById("products");

    if (!container) return;

    const res = await fetch(API);

    const products = await res.json();

    container.innerHTML = "";


    // ================= EMPTY PRODUCTS =================
    if (products.length === 0) {

      container.innerHTML = `
        <h2 style="text-align:center;">
          No products available
        </h2>
      `;

      return;
    }


    // ================= LOOP PRODUCTS =================
    products.forEach(p => {

      const div =
        document.createElement("div");

      div.className = "card";


      // ================= CATEGORY =================
      div.setAttribute(
        "data-category",
        p.category || "men"
      );


      div.innerHTML = `

        <!-- PRODUCT IMAGE -->
        <img
          src="${
            p.image ||
            'https://via.placeholder.com/300'
          }"

          class="product-img"
        />


        <!-- PRODUCT NAME -->
        <h2>${p.name}</h2>


        <!-- PRODUCT DESCRIPTION -->
        <p>${p.description}</p>


        <!-- CATEGORY -->
        <p>
          Category:
          <b>
            ${
              p.category || "men"
            }
          </b>
        </p>


        <!-- PRICE -->
        <h3>
          ₹${Number(p.price)}
        </h3>


        <!-- ADD TO CART -->
        <button
          class="btn"

          onclick="
            addToCart(
              '${p._id}',
              '${p.name}',
              ${Number(p.price)}
            )
          "
        >
          Add to Cart 🛒
        </button>


        <!-- ADMIN DELETE BUTTON -->
        ${
          isAdmin()

          ? `

            <button

              onclick="
                deleteProduct('${p._id}')
              "

              style="
                background:red;
                color:white;
                margin-top:10px;
              "
            >

              Delete ❌

            </button>

          `

          : ""
        }

      `;

      container.appendChild(div);

    });


    // ================= HIDE LOADING =================
    const loading =
      document.getElementById("loading");

    if (loading) {

      loading.style.display = "none";
    }

  } catch (err) {

    console.log(err);

    alert("Error loading products");
  }
}


/* ================= DELETE PRODUCT ================= */
async function deleteProduct(id) {

  const token = getToken();

  if (!token) {

    alert("Login required");

    return;
  }

  const confirmDelete =
    confirm(
      "Are you sure you want to delete this product?"
    );

  if (!confirmDelete) return;

  try {

    const res =
      await fetch(
        `${API}/${id}`,
        {
          method: "DELETE",

          headers: {
            Authorization:
              "Bearer " + token
          }
        }
      );

    const data =
      await res.json();

    alert(data.message);

    loadProducts();

  } catch (err) {

    console.log(err);

    alert("Error deleting product");
  }
}


/* ================= ADD TO CART ================= */
function addToCart(id, name, price) {

  let cart =
    JSON.parse(
      localStorage.getItem("cart")
    ) || [];

  cart.push({

    id,

    name,

    price: Number(price)
  });

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  alert("Added to cart 🛒");
}


/* ================= LOAD CART ================= */
function loadCart() {

  const cartItems =
    document.getElementById("cartItems");

  const totalBox =
    document.getElementById("total");

  if (!cartItems) return;

  let cart =
    JSON.parse(
      localStorage.getItem("cart")
    ) || [];

  cartItems.innerHTML = "";

  let total = 0;


  // ================= EMPTY CART =================
  if (cart.length === 0) {

    cartItems.innerHTML = `
      <h3>
        Cart is empty 🛒
      </h3>
    `;

    if (totalBox) {
      totalBox.innerText = "";
    }

    return;
  }


  // ================= LOOP CART =================
  cart.forEach((item, index) => {

    total += Number(item.price);

    const li =
      document.createElement("li");

    li.innerHTML = `

      ${item.name}
      - ₹${item.price}

      <button
        onclick="removeItem(${index})"

        style="
          margin-left:10px;
        "
      >
        ❌ Remove
      </button>

    `;

    cartItems.appendChild(li);

  });


  // ================= TOTAL =================
  if (totalBox) {

    totalBox.innerText =
      "Total: ₹" + total;
  }
}


/* ================= REMOVE ITEM ================= */
function removeItem(index) {

  let cart =
    JSON.parse(
      localStorage.getItem("cart")
    ) || [];

  cart.splice(index, 1);

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  loadCart();
}


/* ================= CLEAR CART ================= */
function clearCart() {

  localStorage.removeItem("cart");

  loadCart();

  alert("Cart cleared 🧹");
}


/* ================= CHECKOUT ================= */
function checkout() {

  alert(
    "Order placed successfully 🎉"
  );

  localStorage.removeItem("cart");

  loadCart();
}


/* ================= LOGOUT ================= */
function logout() {

  localStorage.removeItem("token");

  localStorage.removeItem("user");

  localStorage.removeItem("cart");

  alert("Logged out successfully");

  window.location.href =
    "login.html";
}


/* ================= INIT ================= */
loadProducts();

loadCart();