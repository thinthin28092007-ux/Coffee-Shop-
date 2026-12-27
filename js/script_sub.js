/*control the plan for monthly and yearly*/
const toggleEle = document.getElementById("shopBillControl");
const priceEle = document.querySelectorAll(".price");
const periodEle = document.querySelectorAll(".period");
const oldEle = document.querySelectorAll(".shop-old-price");
toggleEle.addEventListener("change", function () {
  const yearlyCheckValue = this.checked;
  priceEle.forEach((priceCard) => {
    if (yearlyCheckValue) priceCard.textContent = priceCard.dataset.yearly;
    else priceCard.textContent = priceCard.dataset.monthly;
  });
  periodEle.forEach((periodCard) => {
    periodCard.textContent = yearlyCheckValue ? "/year" : "/month";
  });
  oldEle.forEach((oldCard) => {
    if (yearlyCheckValue) oldCard.classList.remove("d-none");
    else oldCard.classList.add("d-none");
  });
});

/* subscribe popup - Success message with SweetAlert */
const subFormEle = document.getElementById("subscribeForm");
const subEmailEle = document.getElementById("subEmail");
const subModalEle = document.getElementById("subscribeModal");

subFormEle.addEventListener("submit", function(event){
    event.preventDefault();
    // console.log(subEmailEle.value);
    const email=subEmailEle.value;

    bootstrap.Modal.getInstance(subModalEle).hide();
    
    Swal.fire({
    title: "Thank you for subscribing",
    text: `Your coffe ritual is ready. We sent a confirmation to ${email}`,
    icon: "success"
});

subEmailEle.reset();
   
    
    
});

