// =========================================
// LOADER INTRO
// =========================================

window.addEventListener("load", () => {

  const loader =
  document.getElementById("loader");

  if(loader){

    setTimeout(() => {

      loader.style.opacity = "0";

      setTimeout(() => {

        loader.style.display = "none";

      }, 800);

    }, 1800);

  }

});


// =========================================
// TYPING TEXT EFFECT
// =========================================

const typing =
document.getElementById("typing");

if(typing){

  const words = [
    "MEP Engineer",
    "BIM Modeler",
    "Drafter",
    "3D Designer",
    "Revit Specialist"
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect(){

    const currentWord =
    words[wordIndex];

    if(isDeleting){

      typing.textContent =
      currentWord.substring(0, charIndex--);

    } else {

      typing.textContent =
      currentWord.substring(0, charIndex++);

    }

    // selesai ngetik
    if(!isDeleting &&
       charIndex === currentWord.length + 1){

      isDeleting = true;

      setTimeout(typeEffect, 1200);

      return;

    }

    // selesai hapus
    if(isDeleting && charIndex === 0){

      isDeleting = false;

      wordIndex++;

      if(wordIndex >= words.length){
        wordIndex = 0;
      }

    }

    setTimeout(
      typeEffect,
      isDeleting ? 55 : 110
    );

  }

  typeEffect();

}


// =========================================
// HEADER HIDE ON SCROLL
// =========================================

const header =
document.getElementById("header");

let lastScroll = 0;

window.addEventListener("scroll", () => {

  const currentScroll =
  window.pageYOffset;

  if(header){

    // hide hanya kalau scroll jauh
    if(
      currentScroll > lastScroll &&
      currentScroll > 120
    ){

      header.classList.add("hide");

    } else {

      header.classList.remove("hide");

    }

    // background lebih gelap saat scroll
    if(currentScroll > 50){

      header.style.background =
      "rgba(0,0,0,.78)";

    } else {

      header.style.background =
      "rgba(0,0,0,.25)";

    }

  }

  lastScroll = currentScroll;

});


// =========================================
// PREMIUM CAROUSEL
// =========================================

const carousel =
document.getElementById("carousel");

const rightBtn =
document.getElementById("rightBtn");

const leftBtn =
document.getElementById("leftBtn");

if(carousel && rightBtn && leftBtn){

  rightBtn.addEventListener("click", () => {

    carousel.scrollBy({
      left: 420,
      behavior: "smooth"
    });

  });

  leftBtn.addEventListener("click", () => {

    carousel.scrollBy({
      left: -420,
      behavior: "smooth"
    });

  });

}


// =========================================
// LOGO REPLAY INTRO
// =========================================

const logoBtn =
document.getElementById("logoBtn");

if(logoBtn){

  logoBtn.addEventListener("click", () => {

    const loader =
    document.getElementById("loader");

    if(loader){

      loader.style.display = "flex";

      loader.style.opacity = "1";

      const logo =
      loader.querySelector("img");

      // reset animasi
      logo.style.animation = "none";

      setTimeout(() => {

        logo.style.animation =
        "logo 2.5s ease forwards";

      }, 20);

      // hide lagi
      setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

          loader.style.display = "none";

        }, 800);

      }, 1800);

    }

  });

}


// =========================================
// MOBILE MENU
// =========================================

const menuBtn =
document.getElementById("menuBtn");

const mobileNav =
document.getElementById("mobileNav");

if(menuBtn && mobileNav){

  menuBtn.addEventListener("click", () => {

    mobileNav.classList.toggle("active");

  });

}


// =========================================
// AUTO CLOSE MOBILE MENU
// =========================================

const navLinks =
document.querySelectorAll("nav a");

navLinks.forEach(link => {

  link.addEventListener("click", () => {

    if(mobileNav){

      mobileNav.classList.remove("active");

    }

  });

});


// =========================================
// SCROLL REVEAL ANIMATION
// =========================================

const revealElements =
document.querySelectorAll(
  ".card, .service-card, .stat-card, .quote-box, .contact-frame"
);

function revealOnScroll(){

  revealElements.forEach(el => {

    const windowHeight =
    window.innerHeight;

    const revealTop =
    el.getBoundingClientRect().top;

    if(revealTop < windowHeight - 100){

      el.classList.add("show");

    }

  });

}

window.addEventListener(
  "scroll",
  revealOnScroll
);

revealOnScroll();


// =========================================
// ACTIVE NAV LINK
// =========================================

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop =
    section.offsetTop - 150;

    const sectionHeight =
    section.clientHeight;

    if(window.scrollY >= sectionTop){

      current =
      section.getAttribute("id");

    }

  });

  navItems.forEach(link => {

    link.classList.remove("active-link");

    if(
      link.getAttribute("href") ===
      `#${current}`
    ){

      link.classList.add("active-link");

    }

  });

});


// =========================================
// PARALLAX HERO EFFECT
// =========================================

const heroImage =
document.querySelector(".hero-image img");

window.addEventListener("mousemove", (e) => {

  if(heroImage &&
     window.innerWidth > 768){

    const x =
    (window.innerWidth / 2 - e.pageX) / 40;

    const y =
    (window.innerHeight / 2 - e.pageY) / 40;

    heroImage.style.transform =
    `translate(${x}px, ${y}px)`;

  }

});


// =========================================
// SMOOTH BUTTON GLOW
// =========================================

const buttons =
document.querySelectorAll(
  ".primary-btn, .see-more, .contact-btn"
);

buttons.forEach(btn => {

  btn.addEventListener("mouseenter", () => {

    btn.style.boxShadow =
    "0 0 25px rgba(0,212,255,.35)";

  });

  btn.addEventListener("mouseleave", () => {

    btn.style.boxShadow =
    "none";

  });

});