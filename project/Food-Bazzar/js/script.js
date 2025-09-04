$(document).ready(function(){
    $('.carousel').flickity({
        cellAlign:'left',
        contain:true,
        freeScroll:true,
        autoPlay:1500,
    })
    //Catagory slider
    $('.flick_item .carousel').flickity({
        cellAlign:'left',
        contain:true,
        autoPlay:false,
        pageDots:false,
       
    })
    $('.cat_perv').on('click',function(){
        $('.flick_item .carousel').flickity('previous')
    })
    $('.cat_next').on('click',function(){
        $('.flick_item .carousel').flickity('next')
    })
    //Brand Iteam Slider
    $('.brand_flick .carousel').flickity({
        cellAlign:'left',
        contain:true,
        autoPlay:false,
        pageDots:false,
       
    })
    $('.brand_perv ').on('click',function(){
        $('.brand_flick .carousel').flickity('previous')
    })
    $('.brand_next').on('click',function(){
        $('.brand_flick .carousel').flickity('next')
    })
})