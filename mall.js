let lastScroll = 0;

const backBtn = document.querySelector(".back-btn");

window.addEventListener("scroll", () => {

  let currentScroll = window.pageYOffset;

  if(currentScroll > lastScroll){

    backBtn.style.transform = "translateY(-80px)";
    backBtn.style.opacity = "0";

  } else {

    backBtn.style.transform = "translateY(0)";
    backBtn.style.opacity = "1";
  }

  lastScroll = currentScroll;

});