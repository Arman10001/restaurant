
/* SWIPER */
var swiper = new Swiper(".mySwiper", {
  effect: "fade", 
    fadeEffect: {
        crossFade: true 
    },
    speed:700,
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
});



/* Header Sticky */

window.onscroll = function() {myFunction()};
var header = document.getElementById("header");
var sticky = header.offsetTop;
function myFunction() {
  if (window.pageYOffset> sticky) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}

window.addEventListener("scroll", function() {
    var header = document.querySelector(".header");
    if (window.pageYOffset > 320) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
});


/* Menu Scroll */
function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({behavior: 'smooth'});
}


/* Reservation Confirmation */
function display()
{
  event.preventDefault();
    var a = document.getElementById("name").value;
    var b = document.getElementById("date").value;
    var c = document.getElementById("time").value;
    var d = document.getElementById("email").value;
    var e = document.getElementById("people").value;

    if (a === "" || b === "" || c === "" || d==="" || e==="") {
      alert("Please fill out all required fields.");
      return; 
  }
    document.getElementById("ans").innerHTML="The Reservation for Mr./Mrs." + a + "is Confirmed on" +" " + b +" " + "at" +" "+ c;

}


// Get the current date
var today = new Date();
var dd = String(today.getDate()).padStart(2, '0');
var mm = String(today.getMonth() + 1).padStart(2, '0'); 
var yyyy = today.getFullYear();

today = yyyy + '-' + mm + '-' + dd;

document.getElementById("date").setAttribute("min", today);



