// DROPDOWN MENU
function showAndHide() {
  $(".dropdown").toggleClass("hide");
  $(".dropdown").toggleClass("menu-on");
  $(".drop-links").toggleClass("menu-off");
  $(".drop-links").toggleClass("position-repative");
  $(".drop-links a").toggleClass("burger-stays-in-place");
  $(".dropdown").toggleClass("menu-down");
  $("main").toggleClass("blur");
};

function leaveMenu() {
  $(".dropdown").addClass("hide");
};

/* INIT */
function init () {
  $(".fa-bars").click(showAndHide);
  $(".dropdown").mouseleave(leaveMenu);
};

$(document).ready(init);