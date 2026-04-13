$(document).ready(function(){

$(".menu_button").click(function(){
  $(this).toggleClass("active");
  $(".megamenu_bg").fadeToggle();
  $(".container_wrap nav .gnb").toggleClass("active");
});


});