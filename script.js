const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  }));
}
document.getElementById("year").textContent = new Date().getFullYear();

const qty=document.getElementById("quantity");
if(qty){qty.addEventListener("change",()=>{document.getElementById("quantity-value").textContent=qty.value;const amount=999*Number(qty.value);document.getElementById("unit-price").textContent="₹"+amount.toLocaleString("en-IN");document.getElementById("total-price").textContent="₹"+amount.toLocaleString("en-IN")+" + shipping";});}
const checkoutForm=document.getElementById("checkout-form");
if(checkoutForm){checkoutForm.addEventListener("submit",event=>{event.preventDefault();const box=document.getElementById("checkout-message");box.textContent="Thank you! This is only a checkout preview. No order has been placed and no personal details have been sent or stored. We will activate checkout after the final price, product pack size and payment process are confirmed.";box.classList.add("show");});}
