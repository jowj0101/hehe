$(document).ready(function() {
  	  /*make ralph wink when mouse enters*/
  		  $('.ralph-container').mouseover(function(){
      $('.eyes').html('<p>u<span>----</span>u</p>');
    });
    $('.ralph-container').mouseout(function(){
      $('.eyes').html('<p>o<span>----</span>o</p>');
    });
  		  /*make message random rgb color*/
    $('.greeting').click(function() {
        var r = (Math.floor(Math.random() * 256));
      	  var g = (Math.floor(Math.random() * 256));
      		  var b = (Math.floor(Math.random() * 256));
        var color = 'rgb(' + r + ',' + g + ',' + b + ')';
      $('.message').css("color", color);
    });
  	  /*change heart color*/
    $('.heart').click(function () {
    	  $('.right-round').toggleClass('highlighted');
      $('.left-round').toggleClass('highlighted');
    });
});
