// Mobile Menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function(){

navLinks.classList.toggle("show");

});



// Testimonials Slider

const testimonials = [

{
text:"Amazing platform for remote teams.",
author:"Sarah",
img:"https://randomuser.me/api/portraits/women/44.jpg"
},

{
text:"Our productivity increased 40% using TaskFlow.",
author:"John",
img:"https://randomuser.me/api/portraits/men/32.jpg"
},

{
text:"Best project management software we've used.",
author:"David",
img:"https://randomuser.me/api/portraits/men/64.jpg"
}

];

let index = 0;

function changeTestimonial(){

index++;

if(index >= testimonials.length){
index = 0;
}

document.getElementById("quote").textContent =
testimonials[index].text;

document.getElementById("author").textContent =
"- " + testimonials[index].author;

document.getElementById("avatar").src =
testimonials[index].img;

}

setInterval(changeTestimonial,3000);



// Contact Form

document
.getElementById("contactForm")
.addEventListener("submit", function(e){

e.preventDefault();

alert("Message Sent Successfully");

});