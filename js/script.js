// <======On scroll Nav Active======>
let sections = document.querySelectorAll("section");
let navs = document.querySelectorAll(".fixd_header .nav_bar .nav_txt");
window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navs.forEach((links) => {
        links.classList.remove("active");
        document
          .querySelector(".fixd_header .nav_bar .nav_txt[href*=" + id + "]")
          ?.classList.add("active");
      });
    }
  });
};
// <=======Mobil Toggel Bar=====>
let nav_toggleBtn = document.querySelector(".nav_icon");
let icon = nav_toggleBtn.querySelector(".bi-justify");
let fixd_bar = document.querySelector(".fixd_header");
 nav_toggleBtn.onclick = function () {
 
  if (icon.classList.contains("bi-justify")) {
    icon.classList.replace("bi-justify", "bi-x");
    fixd_bar.classList.add('mobile_nav_active')
  } else {
    icon.classList.replace("bi-x", "bi-justify");
    fixd_bar.classList.remove('mobile_nav_active')
  }
};
// <====Pure Counter=====>
  new PureCounter();

// <==========Skill Content=====>
  
  (function() {
  "use strict";

  //easy slector helper funtion 

  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  //easy event listener function 

  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

   //easy on scroll event listener 

    const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  //Skill Content
  
  let skillsContent=select('.skill_content')
  if(skillsContent)
{
  new Waypoint(
    {
      element:skillsContent,
      offset:'80%',
      handler:function(direction)
      {
        let progress=select('.progress .progress-bar',true)
        progress.forEach((el)=>
        {
          el.style.width=el.getAttribute('aria-valuenow') + '%'
        });
      }
    }
  )
}; 
// <======ISOTOP=========>
  window.addEventListener('load',()=>{
    let portfolioContainer = select('.portfolio_container');
    if(portfolioContainer){
      let portfolioIsoTop = new Isotope(portfolioContainer,{
        itemSelector:'.portfolio_item'
      })
      let portfolioFilter = select('.portfolio_flex li',true);
      on('click','.portfolio_flex li', function(e){
            e.preventDefault()
            portfolioFilter.forEach(function(el){
              el.classList.remove('filter-active')
            })
            this.classList.add('filter-active');
            portfolioIsoTop.arrange({
              filter:this.getAttribute('data-filter')
            })
      },true)
    }
  });
  const portfolioLightbox=GLightbox(
    {
      selector:'.portfolio-lightbox'
    }
  )
 
  new Swiper('.testimonial-slider',{
    speed:600,
    loop:true,
    autoplay:{
      delay:5000,
      disableOnInteraction:false
    },
    slidePerView:'auto',
    pagination:{
      el:'.swiper-pagination',
      type:'bullets',
      clickable:true
    },
    breakpoints: {
      // when window width is >= 320px
      320: {
        slidesPerView: 1,
        spaceBetween: 20
      },
      // when window width is >= 640px
      640: {
        slidesPerView: 3,
        spaceBetween: 40
      }
    }
  });
  let backtotop=select('.back_to_top')
  if(backtotop)
  {
    const toggleBacktotop=()=>
    {
      if(window.scrollY > 100)
      {
        backtotop.classList.add('active')
      }
      else
      {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load',toggleBacktotop)
    onscroll(document,toggleBacktotop)
  }
 })()