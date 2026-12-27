/*control for navigation link active*/
document.addEventListener("DOMContentLoaded",()=>{
    /*access the all link element by using class name*/
    const navLinks=document.querySelectorAll(".navbar-nav .nav-link");
    /*iterate link by link from navLinks*/
    navLinks.forEach(link=>{
        //add click event for each link*/
        link.addEventListener("click", function(){
            //1)remove active
            document.querySelector(".navbar-nav .nav-link.active")?.classList.remove("active");
            //2)add active to current 
            this.classList.add("active");
        });

    });

});

function showToastMessage(type,message){
    Swal.fire(
        {
             toast:true,
             title: '☕️'+ message,
             //icon:type,
             //imageUrl:'images/bell.jpg.avif',
             //imageWidth: 30,
             //imageHeight: 30,
             showConfirmButton:false,
             position: 'top-end',
             timer: 2000,
             timerProgressBar:true
        }
       
    );
}
const badgeELe=document.getElementById("shopCartBadge");
function updateCartBadgeUI(){
    let totalItems=0;
    const localItemsInCart=localStorage.getItem("magicshop_cart");
    if (localItemsInCart){
        let shopCart=JSON.parse(localItemsInCart);
        for (const cart of shopCart){
            totalItems=totalItems+cart.quantity;
        }
    
    }
    if(badgeELe){
    badgeELe.textContent=totalItems;
    }
}
updateCartBadgeUI();

//show dialog box
const formEl=document.getElementById("discountForm");
const mesgEl=document.getElementById("shopPopupMessage");
const dialogEl=document.querySelector(".shop-popup-container");
if (formEl){
formEl.addEventListener("submit",function(event){
   event.preventDefault(); //prevent page refresh
   mesgEl.textContent="Your discount email is begin sent...";
   mesgEl.style.color="green";
  

    formEl.style.display="none";
    setTimeout(function(){
        dialogEl.style.display="none";
    },1000);
});
document.querySelector(".shop-popup-close-btn")
.addEventListener("click", function(){
    dialogEl.style.display="none";
  });
}