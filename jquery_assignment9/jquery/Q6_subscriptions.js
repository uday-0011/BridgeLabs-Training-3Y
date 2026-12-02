$(document).ready(function () {
  let notificationsEnabled = false;

  function showMessage(message) {
    // Insert a fresh success/status message into the DOM.
    $("#messages").prepend($("<p>").text(message));
  }

  function topicClickHandler() {
    const topic = $(this).text();
    showMessage(`You selected the ${topic} topic.`);
  }

  // Delegated .on() also handles topic buttons added later.
  $("#topics").on("click", ".topic", topicClickHandler);

  $("#subscribe").on("click", function () {
    notificationsEnabled = true;
    $("#notificationStatus").text("Notifications: Enabled");
    showMessage("Subscription successful. Notifications are enabled.");
  });

  $("#unsubscribe").on("click", function () {
    notificationsEnabled = false;
    $("#notificationStatus").text("Notifications: Disabled");
    showMessage("You have unsubscribed. Notifications are disabled.");
  });

  $("#addTopic").on("click", function () {
    const topic = $("#newTopic").val().trim();
    if (!topic) {
      showMessage("Please enter a topic name.");
      return;
    }

    // Add the new item. Delegated .on() above automatically handles its click.
    const $item = $("<li>");
    $item.append($("<button>", { class: "topic", type: "button", text: topic }));
    $item.append(" ", $("<button>", { class: "remove", type: "button", text: "Remove" }));
    $("#topics").append($item);
    $("#newTopic").val("");
    showMessage(`${topic} topic added.`);
  });

  // Remove the selected topic and detach its direct click handler before removal.
  $("#topics").on("click", ".remove", function () {
    const $topicButton = $(this).siblings(".topic");
    $topicButton.off("click", topicClickHandler);
    const topic = $topicButton.text();
    $(this).closest("li").remove();
    showMessage(`${topic} topic removed.`);
  });
});
