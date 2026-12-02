$(document).ready(function () {
  let current = 0;
  let rotationTimer = null;
  const $banners = $(".banner");

  // Hide only the banner whose own Hide button was clicked.
  $(".hide").on("click", function () {
    $(this).closest(".banner").hide();
  });

  $("#showAll").on("click", function () { $banners.show(); });
  $("#slideUp").on("click", function () { $banners.slideUp(); });
  $("#slideDown").on("click", function () { $banners.slideDown(); });
  $("#fadeOut").on("click", function () { $banners.fadeOut(500); });
  $("#fadeIn").on("click", function () { $banners.fadeIn(500); });

  // Rotate one banner at a time, fading out the old one and fading in the next.
  function showNextBanner() {
    $banners.hide();
    $banners.eq(current).fadeIn(400);
    current = (current + 1) % $banners.length;
  }

  $("#rotate").on("click", function () {
    if (rotationTimer !== null) return;
    showNextBanner();
    rotationTimer = setInterval(showNextBanner, 5000);
  });

  $("#stopRotate").on("click", function () {
    clearInterval(rotationTimer);
    rotationTimer = null;
  });
});
