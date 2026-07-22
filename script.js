const menuBtn = document.getElementById("menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.onclick = () => {

navLinks.classList.toggle("active");

};

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

cards.forEach(card=>{

const top = card.getBoundingClientRect().top;

if(top < window.innerHeight-100){

card.classList.add("show");

}

});

});

document.getElementById("reserveBtn").onclick = ()=>{

alert("Thank you! Reservation feature coming soon.");

}