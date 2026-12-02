$(document).ready(function () {
  let postNumber = 6;

  $("#addPost").on("click", function () {
    // append() inserts a new post at the end of the post list.
    $("#posts").append(
      $("<article>", { class: "post" }).append(
        $("<h2>").text(`New Post ${postNumber++}`),
        $("<p>").text("This post was added dynamically.")
      )
    );
  });

  $("#prependPost").on("click", function () {
    // prepend() inserts the featured post as the first child.
    $("#posts").prepend(
      $("<article>", { class: "post featured" }).append(
        $("<h2>").text("Featured: Latest Update"),
        $("<p>").text("This is the featured blog post.")
      )
    );
  });

  $("#removePost").on("click", function () {
    $("#posts").children(".post").last().remove();
  });

  $("#addTag").on("click", function () {
    const $firstPost = $("#posts").children(".post").first();
    // before() places a tag immediately before the first post.
    $firstPost.before($("<span>", { class: "tag", text: "Editor's Pick" }));
    // after() places another tag immediately after that post.
    $firstPost.after($("<span>", { class: "tag", text: "Updated" }));
  });

  $("#highlightKeywords").on("click", function () {
    // Highlight posts whose text contains a chosen keyword.
    $(".post").each(function () {
      const content = $(this).text().toLowerCase();
      $(this).toggleClass("featured", content.includes("javascript") || content.includes("jQuery".toLowerCase()));
    });
  });
});
