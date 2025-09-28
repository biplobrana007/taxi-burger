/* all container*/
const categoryContainer = document.getElementById("category-container");
const foodCardContainer = document.getElementById("card-container");
const cartContainer = document.getElementById("cart-container");
// /*  global variable */
// let cart = [];
// console.log(cart);

/* data loading functions */
const loadCategories = async () => {
  const res = await fetch(
    "https://taxi-kitchen-api.vercel.app/api/v1/categories"
  );
  const data = await res.json();
  displayCategories(data.categories);
};

const loadFood = async (id) => {
  const url = id
    ? `https://taxi-kitchen-api.vercel.app/api/v1/categories/${id}`
    : "https://taxi-kitchen-api.vercel.app/api/v1/foods/random";
  const res = await fetch(url);
  const data = await res.json();
  displayFood(data.foods);
};

const loadRandomFood = async () => {
  const res = await fetch(
    "https://taxi-kitchen-api.vercel.app/api/v1/foods/random"
  );
  const data = await res.json();
  displayFood(data.foods);
};

/* data displaying functions */

const displayCategories = (categories) => {
  //   console.log(categories);
  categories.forEach((category) => {
    categoryContainer.innerHTML += `
            <div onclick="loadFood(${category.id})"
              class="flex items-center cursor-pointer hover:bg-gray-200 gap-3 px-5 py-1 bg-white rounded-sm text-lg font-semibold"
            >
              <img src="${category.categoryImg}" alt="" class="w-auto h-8 hidden lg:inline" />
              <span>${category.categoryName}</span>
            </div>
    `;
  });
};

const displayFood = (foods) => {
  //   console.log(foods);
  foodCardContainer.innerHTML = "";
  foods.forEach((food) => {
    foodCardContainer.innerHTML += `
            <div id="${food.id}" class="bg-white flex flex-col md:flex-row shadow-sm items-center gap-10 p-5 rounded-lg">
              <div class="bg-[url(${food.foodImg})] p-20 w-full h-60 md:h-auto md:w-auto  rounded-xl bg-center bg-cover bg-no-repeat"></div>
              <div class="space-y-1 w-full ">
                <h2 class="text-xl font-semibold">${food.title}</h2>
                <span class="bg-[#febe00d0] text-amber-900 py-1 px-2 rounded-md">${food.category}</span>
                <div class="flex items-center gap-5 ">
                  <div class="border-2 w-full border-black/20 my-5"></div>
                  <span class="whitespace-nowrap text-amber-900 font-semibold ">$ <span>${food.price}</span> BDT</span>
                </div>
                <button  class="add-to-cart cursor-pointer hover:bg-[#febf00] bg-[#febe00d0] py-2 px-4 text-amber-900 font-semibold rounded-sm flex justify-center items-center gap-2">
                  <i class="fa-solid fa-square-plus text-lg "></i>
                  Add This Item
                </button>
              </div>
            </div>
    `;
  });

  foodCardContainer.addEventListener("click", (e) => {
    const btn = e.target;
    const id = btn.parentNode.parentNode.id;
    const title = btn.parentNode.children[0].innerText;
    const img = btn.parentNode.parentNode.children[0].classList[0];
    let price = btn.parentNode.children[2].children[1].innerText;
    price = price.split("$").join("").split("BDT").join("").split(" ").join("");
    if (btn.className.includes("add-to-cart")) {
      let duplicateCart = document.querySelectorAll(`.cart-${id}`);
      let cartToOpen = document.getElementById(`cart-${id}`);
      if (cartToOpen !== null) {
        cartToOpen.classList.remove("hidden");
        cartToOpen.classList.add("flex");
      }

      console.log(document.getElementById(`cart-${id}`));
      if (duplicateCart.length === 0) {
        cartContainer.innerHTML += `
            <div id="cart-${id}" class=" flex cart cart-${id} p-3 items-center gap-3 rounded-xl bg-white shadow-sm">
              <div class="${img} p-8 bg-cover bg-center bg-no-repeat rounded-xl"></div>
              <div class="flex justify-between items-start w-full gap-5 ">
              <div>
                  <h2 class="text-lg font-semibold text-amber-900">${title}</h2>
                  <p class="flex gap-[6px] text-amber-900 font-semibold"><span id="cart-qty-${id}">0</span>X<span>$</span><span>${price}</span>BDT</p>
              </div>
                <button
                class=" top-0 "
              >
                <i class="close-cart-btn close-cart-btn bg-red-500  cursor-pointer pl-[10px] pr-5 py-[6px] text-center rounded-full fa-solid fa-xmark text-white"></i>
              </button>
            </div>
          </div>
          
       `;
      }

      const cartTotal = document.getElementById("cart-total").innerText;
      let cartQty = Number(document.getElementById(`cart-qty-${id}`).innerText);
      cartQty = cartQty + 1;
      document.getElementById(`cart-qty-${id}`).innerText = cartQty;

      document.getElementById("cart-total").innerText =
        Number(cartTotal) + Number(price);
    }
  });
};
cartContainer.addEventListener("click", (e) => {
  const btn = e.target;

  const singleCartPrice =
    btn.parentNode.parentNode.parentNode.children[1].children[0].children[1]
      .children[2].innerText;

  const cartQty =
    btn.parentNode.parentNode.parentNode.children[1].children[0].children[1]
      .children[0].innerText;

  const cartTotal =
    cartContainer.parentNode.children[3].children[0].children[1].innerText;
  let totalSingleCartPrice = Number(cartQty) * Number(singleCartPrice);

  const detuctedPrice = Number(cartTotal) - totalSingleCartPrice;
  const cartToClose = btn.parentNode.parentNode.parentNode;
  console.log(cartToClose);
  if (btn.className.includes("close-cart-btn")) {
    document.getElementById("cart-total").innerText = detuctedPrice;
    cartToClose.classList.add("hidden");
    cartToClose.classList.remove("flex");
    btn.parentNode.parentNode.parentNode.children[1].children[0].children[1].children[0].innerText = "0";
  }
});

/* calling functions*/

loadCategories();
loadRandomFood();
