$(document).ready(function () {
  const $courses = $("#courseList li");

  function filterCourses() {
    const query = $("#search").val().trim();
    let matched = 0;

    $courses.each(function () {
      const originalText = $(this).text();
      const isMatch = originalText.toLowerCase().includes(query.toLowerCase());

      // Show only matching courses; restore original text before applying a new highlight.
      $(this).text(originalText).toggle(isMatch).removeClass("match");

      if (isMatch) {
        matched++;
        $(this).addClass("match");

        // Highlight the matching substring with <mark>, using text-safe construction.
        if (query) {
          const index = originalText.toLowerCase().indexOf(query.toLowerCase());
          const before = originalText.slice(0, index);
          const found = originalText.slice(index, index + query.length);
          const after = originalText.slice(index + query.length);
          $(this).empty().append(document.createTextNode(before))
            .append($("<mark>").text(found))
            .append(document.createTextNode(after));
        }
      }
    });

    $("#count").text(`Showing ${matched} of ${$courses.length} courses`);
  }

  // keyup runs the filter as the visitor types.
  $("#search").on("keyup", filterCourses);

  $("#clearSearch").on("click", function () {
    $("#search").val("");
    filterCourses();
  });
});
