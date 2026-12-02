$(document).ready(function () {
  // Clicking a product highlights it; clicking an unavailable product shows an alert.
  $(".product").on("click", function (event) {
    if ($(event.target).hasClass("favorite")) return;
    $(".product").removeClass("highlight");
    $(this).addClass("highlight");

    if ($(this).attr("data-stock") === "no") {
      alert("Sorry, this product is currently out of stock.");
    }
  });

  // Hover reveals extra details and moving away hides them.
  $(".product").hover(
    function () { $(this).find(".details").stop(true, true).slideDown(150); },
    function () { $(this).find(".details").stop(true, true).slideUp(150); }
  );

  // Favorite button toggles the selected class on its product card.
  $(".favorite").on("click", function (event) {
    event.stopPropagation();
    $(this).closest(".product").toggleClass("selected");
    $(this).text($(this).closest(".product").hasClass("selected") ? "♥" : "♡");
  });
});
