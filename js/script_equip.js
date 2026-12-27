AOS.init();
const products=[
    {
        id:1,
        name: "Coffee Knock Box",
        category:"Mugs",
        price: 380,
        desc:"Shock-Proof Espresso Knock Box,Suitable for Barista Coffee Grinding",
        tooltip:"2 IN 1 coffee bean spoon",
        image:"images2/e1.jpg"
    },
    { id: 2, name: "Calibrated Espresso Hand Tamper", category: "Coffee Accessories", price: 75, desc: " Espresso Coffee Tamper with 3 spring loaded calibrated Espresso Tamper 30lbs Hand Tamper.", tooltip: "Preorder", image: "images2/e12.jpg" },
    { id: 3, name: "Stainless Steel Espresso Machine", category: "Coffee Accessories", price: 15000, desc: "Make cafe-quality espresso, lattes and cappuccino at home with this premium stainless steel coffee machine.", tooltip: "In stock: black and white", image: "images2/e2.jpg" },
    { id: 4, name: "Elegant Manual Coffee Grinder", category: "Coffee Grinder", price: 300, desc: "Upgrade your daily coffee ritual with this beautifully designed manual coffee grinder.", tooltip: "3 years warranty", image: "images2/e3.jpg" },


    { id: 5, name: "Wood Grain Manual Mil with Stainless Steel Burr", category: "Coffee Grinder", price: 259, desc: "Portable Hand Crank Coffee Bean Grinder.", tooltip: "3 years warranty", image: "images2/e4.jpg" },
    { id: 6, name: "Thermal Leak Proof Travel Mug", category: "Mugs", price: 500, desc: "Enjoy your favourite beverages on the move with this 500ml stainless steel mug that features thermal insulation.",tooltip: "500ml size", image: "images2/e5.jpg" },
    { id: 7, name: "Coffee Tumbler", category: "Mugs", price: 1000, desc: "A simple coffee upgrade for your everyday routine.", tooltip: "Free express shipping available", image: "images2/e6.jpg" },
    
    
    { id: 8, name: "Warm cup", category: "Cups", price: 50, desc: "paper coffee cup mockup", tooltip: "Buy one get one!", image: "images2/e7.jpg" },
    { id: 10, name: "Paper cup", category: "Cups", price: 50, desc: "A simple, classic take-away cup", tooltip: "Free express shipping available", image: "images2/e8.jpg" },


    { id: 9, name: "Gooseneck Kettle", category: "Coffee Accessories", price: 200, desc: "With Gooseneck Kettle, you can quickly brew a fresh cup without compromising on flavor.", tooltip: "Preorder", image: "images2/e9.jpg" },
    { id: 10, name: "Portafilter", category: "Coffee Accessories", price: 500, desc: "The handled metal assembly holds an espresso filter basket and locks into an espresso machine", tooltip: "In Stock: 15 units remained", image: "images2/e10.jpg" },

    { id: 11, name: "Milk Pitcher", category: "Coffee Accessories", price: 340, desc: "A well-sized milk pitcher makes it easier to position the steamed wamd and manage milk as it heats.", tooltip: "In Stock: 16 units reamined", image: "images2/e11.jpg" },
    



  ];
const catEle=document.getElementById("shopCategoryContainer");
const prodEle=document.getElementById("shopProductContainer");
const searchEle=document.getElementById("shopSearchBox");
let searchCat="All";


searchEle.addEventListener('input',processFilter);

function processFilter(){
    const searchValue=searchEle.value.toLowerCase().trim();
    
    let searchResult=[]

    for (const p of products){
        if ((p.name.toLowerCase().includes(searchValue)||
        p.desc.toLowerCase().includes(searchValue))
        &&
        (searchCat==="All" || searchCat===p.category)
       ){
         searchResult.push(p); 
         }
     }

      prepareProductContainer(searchResult);
}
function prepareCategoryContainer(){
    const cat=["All"];
    for (p of equipments){
        if (!cat.includes(p.category)){
            cat.push(p.category);
        }
    }
    catEle.innerHTML="";
    for (c of cat){
        const btn=document.createElement("button");
        btn.className=`shop-btn-category ${c===searchCat ? "active": ""}`;
        btn.textContent=c;
        btn.addEventListener("click",function(event){
            searchCat=event.target.textContent;
            processFilter();
            prepareCategoryContainer();
        });
        catEle.appendChild(btn);
    }
}
const notfoundEl=document.getElementById("shopSearchNotFound");
function prepareProductContainer(items){
    prodEle.innerHTML="";
    if (items.length===0){
        notfoundEl.style.display="flex";
        return;
    }else{
       notfoundEl.style.display="none";
        for (p of items){

        const cardEle=document.createElement("article");
        cardEle.className="shop-product-card";
        cardEle.setAttribute("data-aos","fade-up");
        cardEle.innerHTML=`
        <button class="shop-btn-wishlist" aria-label="Add ${p.name} to wishlist" onclick="this.classList.toggle('active')">
           <i class="ri-heart-3-line" aria-hidden="true"></i>
           <i class="ri-heart-3-fill"></i>
        </button>
          <div class="shop-product-image-container"
             data-aos="fade-up"
             data-aos-delay="500">
            <image src="${p.image}" alt="${p.name}" 
            class="zoomable-img">
          </div>
        <div class="shop-product-detail-container">
             <div>
                <div class="shop-category">${p.category}</div>
                <div class="shop-title-container">
                     <h2 class="shop-product-name">${p.name}</h2>
                     <div class="shop-product-tooltip">
                        <span class="shop-info-icon">i</span>
                        <span class="shop-info-text">${p.tooltip}</span>
                     </div>
                </div>
                <p class="shop-product-desc">${p.desc}</p>
              </div>
              <div>
                 <div class="shop-product-price">
                     ฿${p.price.toFixed(1)}
                  </div>
                  <button class="shop-btn-cart"
                    onclick="addToCart(${p.id})">
                     <i class="ri-shopping-bag-3-line me-2"></i>Add to Cart 
                  </button>
              </div>
        </div>
    `;
     prodEle.appendChild(cardEle);

        }
        AOS.refresh();
    }

}
let shopCartItems=[]; 
function addToCart(pid){
    const selectProd=equipments.find(p=> p.id ===pid);

    const localItemsInCartStr=localStorage.getItem("magicshop_cart");
    if (localItemsInCartStr){
        shopCartItems=JSON.parse(localItemsInCartStr);
    }
    const existItem=shopCartItems.find(item=> item.id ===pid);
    if (existItem){
        existItem.quantity+=1;
    }else{
        shopCartItems.push({...selectProd,quantity:1});
    }
    localStorage.setItem("magicshop_cart",
        JSON.stringify(shopCartItems));

    updateCartBadgeUI();

   showToastMessage('success',`Add ${selectProd.name} to Shoppig cart!`);
}

const modalEl=document.getElementById("shopImageModal");
const imageEl=document.getElementById("shopModalContent");
document.addEventListener("click", (e)=>{
    if (e.target.classList.contains("zoomable-img")){
        modalEl.style.display="flex";
        imageEl.src=e.target.src;
    }
    if(e.target.classList.contains("close-btn")){
        modalEl.style.display="none";
    }


});
prepareCategoryContainer();
prepareProductContainer(products);
