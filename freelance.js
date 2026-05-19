// =========================
// LOADER
// =========================

window.addEventListener("load", () => {

  const loader = document.getElementById("loader");

  setTimeout(() => {

    loader.classList.add("hide");

  }, 1200);

});

// =========================
// FORM MODAL
// =========================

const openButtons = document.querySelectorAll(".open-form");
const formOverlay = document.getElementById("formOverlay");
const closeButton = document.getElementById("closeForm");

// OPEN MODAL

openButtons.forEach(button => {

  button.addEventListener("click", () => {

    formOverlay.classList.add("active");

    document.body.style.overflow = "hidden";

  });

});

// CLOSE MODAL FUNCTION

function closeModal(){

  formOverlay.classList.remove("active");

  document.body.style.overflow = "auto";

}

// CLOSE BUTTON

closeButton.addEventListener("click", closeModal);

// CLOSE WHEN CLICK OUTSIDE

formOverlay.addEventListener("click", (e) => {

  if(e.target === formOverlay){

    closeModal();

  }

});

// CLOSE WITH ESC KEY

document.addEventListener("keydown", (e) => {

  if(e.key === "Escape"){

    closeModal();

  }

});

// =========================
// SERVICE DROPDOWN
// =========================

const toggleButtons = document.querySelectorAll(".toggle-btn");

toggleButtons.forEach(button => {

  button.addEventListener("click", () => {

    const content = button.parentElement.parentElement.querySelector(".service-content");

    button.classList.toggle("active");
    content.classList.toggle("active");

    // CHANGE ICON

    if(content.classList.contains("active")){

      button.innerHTML = "−";

    }else{

      button.innerHTML = "+";

    }

  });

});

// =========================
// SCROLL ANIMATION
// =========================

const cards = document.querySelectorAll(".service-card");
const whyCards = document.querySelectorAll(".why-card");

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.classList.add("show");

    }

  });

},{
  threshold:0.15
});

// SERVICE CARD ANIMATION

cards.forEach(card => {

  card.style.opacity = "0";
  card.style.transform = "translateY(60px)";
  card.style.transition = "0.8s ease";

  observer.observe(card);

});

// WHY CARD ANIMATION

whyCards.forEach(card => {

  card.style.opacity = "0";
  card.style.transform = "translateY(60px)";
  card.style.transition = "0.8s ease";

  observer.observe(card);

});

// SHOW CLASS EFFECT

document.addEventListener("DOMContentLoaded", () => {

  const animatedItems = document.querySelectorAll(".service-card, .why-card");

  animatedItems.forEach(item => {

    item.addEventListener("transitionend", () => {

      if(item.classList.contains("show")){

        item.style.opacity = "1";
        item.style.transform = "translateY(0)";

      }

    });

  });

});

// =========================
// NAVBAR SHADOW ON SCROLL
// =========================

const navbar = document.querySelector(".navbar-container");

window.addEventListener("scroll", () => {

  if(window.scrollY > 40){

    navbar.style.background = "rgba(10,12,18,0.92)";
    navbar.style.borderBottom = "1px solid rgba(255,255,255,0.08)";

  }else{

    navbar.style.background = "rgba(10,12,18,0.7)";
    navbar.style.borderBottom = "1px solid rgba(255,255,255,0.05)";

  }

});