
// <========NAV BAR ON SCROLL==========>
  window.addEventListener("scroll",function(){
    let header = document.querySelector(".fixd_nav");
    header?.classList.toggle("sticky",window.scrollY > 0);
   });

// <=====Window Scroll Nav active=========>
  let sections = document.querySelectorAll('section');
  let navs = document.querySelectorAll('.fixd_nav .navbar .nav_style');
  window.onscroll = ()=>{
  sections.forEach(sec =>{
    let top = window.scrollY;
    let offset = sec.offsetTop-150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if(top >= offset && top < offset + height){
      navs.forEach(links =>{
       links.classList.remove('active');
       document.querySelector('.fixd_nav .navbar .nav_style[href*='+ id +']')?.classList.add('active');
      });
    };
  });
};
// <==========First Slider===============>
  // <=======Section Name : Our Doctors=========>
       let swiperCards = new Swiper(".card__content", {
    loop: true,
    spaceBetween: 32,
    grabCursor: true,
  
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      dynamicBullets: true,
    },
  
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  
    breakpoints:{
      600: {
        slidesPerView: 2,
      },
      968: {
        slidesPerView: 3,
      },
    },
  });
  // <============Second Slider==============>
    // <===========Section Name:People Who Love Us=================>
      const progressCircle = document.querySelector(".autoplay-progress svg");
    const progressContent = document.querySelector(".autoplay-progress span");
    var swiper = new Swiper(".mySwiper", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
      },
      on: {
        autoplayTimeLeft(s, time, progress) {
          progressCircle.style.setProperty("--progress", 1 - progress);
          progressContent.textContent = `${Math.ceil(time / 1000)}s`;
        }
      }
    });