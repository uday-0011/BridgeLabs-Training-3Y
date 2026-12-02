$(document).ready(function () {
  // Click a question to show or hide its answer.
  $(".question").on("click", function () {
    $(this).next(".answer").slideToggle();
  });

  // Hover changes the question color; mouse leave restores it.
  $(".question").hover(
    function () { $(this).css("color", "#1769aa"); },
    function () { $(this).css("color", ""); }
  );

  // Double-click any question to close every answer.
  $(".question").on("dblclick", function () {
    $(".answer").slideUp();
  });

  // Focus on an answer input highlights its containing question.
  $(".answer input").on("focus", function () {
    $(this).closest(".faq-item").children(".question").css("background-color", "#fff0b3");
  });

  // Blur resets the question's background.
  $(".answer input").on("blur", function () {
    $(this).closest(".faq-item").children(".question").css("background-color", "");
  });
});
