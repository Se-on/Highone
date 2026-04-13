$(document).ready(function(){

$(".tab_button li").click(function(){
  var result = $(this).attr("data-alt");

  $(".tab_button li").removeClass("active");

  $(".convenience_container").removeClass("active").hide();

  $(this).addClass("active");
  $("#" + result).addClass("active").fadeIn();
});

});