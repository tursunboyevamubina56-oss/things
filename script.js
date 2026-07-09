const sliderTabs =document.querySelectorAll(".slider-tab");
const sliderIndicator =document.querySelector(".slider-indicator");

//update the indecator height and width
const  updateIndicator = (tab, index) => {
    sliderIndicator.style.transform = `translateX(${tab.offsetLeft - 20}px)`;
     sliderIndicator.style.width = `${tab.getBoundingClientRect().width}px`;
}


//Initialize swiper instance
const swiper = new Swiper(".slider-container", {
//    effect: "fade",
   speed: 1300,
   autoplay: {delay: 4000},
on:{
    //update the indicator on slide chage 
    slideChange: () => {
        const currentTabIndex = [...sliderTabs].indexOf(sliderTabs[swiper.activeIndex]);
        updateIndicator(sliderTabs[swiper.activeIndex], currentTabIndex)
    }
}
});

//update the slide and indicator on tab click
sliderTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
        swiper.slideTo(index);
        updateIndicator(tab, index);
    });
});

updateIndicator(sliderTabs[0],0);
window.addEventListener("resize", () => updateIndicator(sliderTabs[swiper.activeIndex], 0));












let totalPrice = 0;
let products = [];

// HTML elementlari
const productList = document.getElementById("product_list");
const searchInput = document.getElementById("search");
const totalPriceElement = document.getElementById("total_price");

// API dan mahsulotlarni olish
async function fetchProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products?limit=10");
        products = await response.json();

        renderProducts(products);
    } catch (error) {
        console.log("Xatolik:", error);
    }
}

// Mahsulotlarni chiqarish
function renderProducts(productsArray) {
    productList.innerHTML = "";

    productsArray.forEach((product) => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product");

        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.title}" width="120">
            <h3>${product.title}</h3>
            <p>Narxi: $${product.price}</p>
            <button onclick="addToCart(${product.price})">
                Sotib olish
            </button>
        `;

        productList.appendChild(productDiv);
    });
}

// Savatga qo'shish
function addToCart(price) {
    totalPrice += price;
    totalPriceElement.textContent = totalPrice.toFixed(2);
}

// Search
searchInput.addEventListener("input", function (e) {
    const value = e.target.value.toLowerCase();

    const filteredProducts = products.filter((product) => {
        return product.title.toLowerCase().includes(value);
    });

    renderProducts(filteredProducts);
});

// Ishga tushirish
fetchProducts();




const themeBtn = document.getElementById("theme_btn");

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.innerHTML="☀️ Light";
        localStorage.setItem("theme","dark");
    }
    else{
        themeBtn.innerHTML="🌙 Dark";
        localStorage.setItem("theme","light");
    }

});


// saqlangan rejimni yuklash

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeBtn.innerHTML="☀️ Light";
}


