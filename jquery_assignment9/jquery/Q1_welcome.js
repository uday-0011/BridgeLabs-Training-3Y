$(document).ready(function () {
  // Select a greeting based on the visitor's local hour.
  const hour = new Date().getHours();
  let greeting;

  if (hour < 12) greeting = "Good morning!";
  else if (hour < 17) greeting = "Good afternoon!";
  else greeting = "Good evening!";

  $("#greeting").text(greeting);

  // Replace the time-based greeting with a motivational quote.
  $("#changeGreeting").on("click", function () {
    $("#greeting").text("Believe in yourself — every small step matters!");
  });

  // Toggle the welcome paragraph without removing it from the page.
  $("#toggleWelcome").on("click", function () {
    $("#welcomeMessage").toggle();
  });

  // Display an alert when the greeting heading is clicked.
  $("#greeting").on("click", function () {
    alert("Thank you for visiting our website!");
  });

  $("#greetingAlert").on("click", function () {
    $("#greeting").trigger("click");
  });
});
