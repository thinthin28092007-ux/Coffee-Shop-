//display product items in the basket that are stored in localstorage
const cartContainerEl=document.getElementById("shopCartList");
const grandTotalEl=document.getElementById("shopCartGrandTotal");
const summaryEl=document.getElementById("shopCartSummaryControls");

function renderCart(){
   cartContainerEl.innerHTML="";
   //get string item from localStorage
   const localShopCartItems=localStorage.getItem("magicshop_cart");
   let shopCartItems=[];
   if (localShopCartItems){
    //convert strings into array
    shopCartItems=JSON.parse(localShopCartItems);
   }
   //check array is empty
   if(shopCartItems.length===0){
    cartContainerEl.innerHTML=`
        <div class='shop-cart-empty'>
            Your cart is empty
        </div>
    `;
    grandTotalEl.innerText="$0";
    summaryEl.style.display="none";
    return;
   }
   summaryEl.style.display="display";
   let grandTotal=0; //intial of grand total
   //display items in shopCartItems
   shopCartItems.forEach(item=>{
      grandTotal=grandTotal+(item.price*item.quantity);
      //alert(item.name+"::"+item.quantity);
      const cartEl=document.createElement('div');
      cartEl.className='shop-cart';
      cartEl.innerHTML=`
         <!--Top ROW: Image, Item name, price on the same row -->
         <div class='shop-cart-top'>
            <img src="${item.image}" alt="${item.name}"
                  class="shop-cart-item-img">
            <div class='shop-cart-details'>
                 <h2 class='shop-cart-name'>
                    ${item.name}
                 </h2>
                 <span class='shop-cart-price'>
                    ฿${item.price.toFixed(3)} each
                 </span>
            </div>
         </div>
          <!--Bottom ROW: -->
          <div class='shop-cart-bottom'>
              <div class='shop-cart-quantity-controls'>
                   <button class='shop-cart-qty-btn'
                       onclick='updateQty(${item.id},-1)'>
                       -
                   </button>
                   <span class='shop-cart-qty'>${item.quantity}</span>
                   <button class='shop-cart-qty-btn'
                         onclick='updateQty(${item.id},+1)'>
                       +
                   </button>
              </div>
              <div class='shop-cart-subtotal-controls'>
                    <span class='shop-cart-subtotal'>
                       ฿${(item.price*item.quantity).toFixed(2)}
                    </span>
                    <button class='shop-cart-remove'
                         onclick='updateQty(${item.id},0)'>
                         <i class="ri-delete-bin-5-line"></i>
                         
                    </button>
              </div>
          </div>
          
     `;
      cartContainerEl.appendChild(cartEl);
});

   grandTotalEl.innerText=`$${grandTotal.toFixed(2)}`;

}
renderCart() //load the function when the page is started.

//update quantity function
//2 parameters 1) update product id, 
//2) update amount
//amt+1 (qty increased) amt-1 (qty decreased ) amt=0 (remove)
function updateQty(pid,amt){
   let cartItems=JSON.parse(localStorage.getItem('magicshop_cart')) || [];

   //get item from shopping basket according to product id
   let item=cartItems.find(i => i.id === pid);

   if(item){
      item.quantity = item.quantity +amt;
      if(item.quantity<=0 || amt==0)
         cartItems=cartItems.filter(i => i.id!== pid);
   }
   localStorage.setItem('magicshop_cart',JSON.stringify(cartItems));
   updateCartBadgeUI(); //Cart No refresh
   renderCart(); //UI refresh 
}

document.getElementById("shopCartClearAll").addEventListener("click",()=>{
   //alert("You click Remove All");
   localStorage.removeItem('magicshop_cart'); //remove all items in basket (local storage)
   updateCartBadgeUI();//update UI of cart amount
   renderCart();//Update UI of Cart Items
   showToastMessage('danger',"Cart Clear Completed");
});