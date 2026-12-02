$(document).ready(function () {
  const API_URL = "http://localhost:3001/products";
  let requestTimer;

  function loadProducts(query) {
    $("#loading").show();
    $("#results").empty();

    // GET /products?q=value; JSON Server filters matching records.
    $.ajax({
      url: API_URL,
      method: "GET",
      data: { q: query },
      dataType: "json"
    })
    .done(function (products) {
      $("#results").empty();
      if (products.length === 0) {
        $("#results").text("No products found");
        return;
      }

      // Build cards safely with jQuery methods rather than inserting raw HTML.
      products.forEach(function (product) {
        const $card = $("<article>", { class: "product" });
        $("<img>", { src: product.image, alt: product.name }).appendTo($card);
        $("<h2>").text(product.name).appendTo($card);
        $("<p>").text("Price: ₹" + product.price).appendTo($card);
        $("#results").append($card);
      });
    })
    .fail(function () {
      $("#results").text("Unable to load products. Check JSON Server.");
    })
    .always(function () {
      $("#loading").hide();
    });
  }

  // Debounce keystrokes slightly so the API is not called for every rapid key press.
  $("#search").on("input", function () {
    clearTimeout(requestTimer);
    const query = $(this).val().trim();
    requestTimer = setTimeout(function () { loadProducts(query); }, 250);
  });

  loadProducts("");
});
