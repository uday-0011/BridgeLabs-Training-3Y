// jQuery 1 alias is jQuery1; jQuery 2 is the global jQuery/$.
jQuery1(function ($) {
  const slides = ["Widget 1", "Widget 2", "Widget 3", "Widget 4"];
  let currentSlide = 0;

  function renderSlide() {
    $("#carouselText").text(slides[currentSlide]);
  }

  // Version 1 controls carousel rotation.
  $("#next").on("click", function () {
    currentSlide = (currentSlide + 1) % slides.length;
    renderSlide();
  });

  $("#previous").on("click", function () {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    renderSlide();
  });

  setInterval(function () {
    currentSlide = (currentSlide + 1) % slides.length;
    renderSlide();
  }, 3000);

  // Version 1 highlights the selected widget.
  $(".widget").on("click", function () {
    $(".widget").removeClass("active");
    $(this).addClass("active");
  });
});

// Version 2 (global jQuery) handles modal popups and hover tooltips.
jQuery(function ($) {
  $("#notify").on("click", function () { $("#modal").fadeIn(200); });
  $("#closeModal").on("click", function () { $("#modal").fadeOut(200); });

  // A simple tooltip using the element's title attribute.
  $(".widget").on("mouseenter", function () {
    const title = $(this).attr("title");
    $(this).attr("data-original-title", title).attr("title", "");
    $("<span class='tooltip-text'>").text(title).appendTo(this);
  }).on("mouseleave", function () {
    $(this).find(".tooltip-text").remove();
    $(this).attr("title", $(this).attr("data-original-title"));
  });
});
