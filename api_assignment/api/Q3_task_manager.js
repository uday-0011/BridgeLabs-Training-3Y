$(document).ready(function () {
  const API_URL = "http://localhost:3003/tasks";

  function loadTasks() {
    const filter = $("#filter").val();
    let params = {};

    // Translate dropdown choice into JSON Server query parameters.
    if (["low", "medium", "high"].includes(filter)) params.priority = filter;
    if (filter === "completed") params.completed = true;

    $("#message").text("Loading tasks...");
    $.ajax({ url: API_URL, method: "GET", data: params, dataType: "json" })
      .done(function (tasks) {
        $("#tasks").empty();
        if (tasks.length === 0) {
          $("#tasks").append($("<li>").text("No tasks found."));
        }
        tasks.forEach(function (task) {
          const $li = $("<li>");
          const $checkbox = $("<input>", { type: "checkbox", checked: task.completed });
          $checkbox.on("change", function () { updateTask(task, this.checked); });
          $li.toggleClass("done", task.completed);
          $li.append($checkbox, document.createTextNode(
            ` ${task.title} — ${task.priority} priority`
          ));
          $("#tasks").append($li);
        });
        $("#message").text(`${tasks.length} task(s) loaded.`);
      })
      .fail(function () { $("#message").text("Could not load tasks. Check JSON Server."); });
  }

  function updateTask(task, completed) {
    $.ajax({
      url: API_URL + "/" + task.id,
      method: "PATCH",
      contentType: "application/json",
      data: JSON.stringify({ completed: completed })
    }).done(loadTasks)
      .fail(function () {
        $("#message").text("Could not update task. Reloading saved status.");
        loadTasks();
      });
  }

  $("#filter").on("change", loadTasks);
  loadTasks();
});
