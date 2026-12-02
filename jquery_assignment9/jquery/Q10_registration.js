$(document).ready(function () {
  // Demo-only list of already registered emails; a real app checks the server/database.
  const registeredEmails = ["existing@example.com", "student@example.com"];
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError($field, errorSelector, message) {
    $field.toggleClass("invalid", Boolean(message));
    $(errorSelector).text(message);
  }

  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();

    const $name = $("#name");
    const $email = $("#email");
    const $password = $("#password");

    const name = $name.val().trim();
    const email = $email.val().trim().toLowerCase();
    const password = $password.val();

    let valid = true;
    $("#success").text("");

    const nameError = name ? "" : "Name is required.";
    setError($name, "#nameError", nameError);
    if (nameError) valid = false;

    let emailError = "";
    if (!emailPattern.test(email)) {
      emailError = "Enter a valid email address.";
    } else if (registeredEmails.includes(email)) {
      emailError = "This email is already registered.";
    }
    setError($email, "#emailError", emailError);
    if (emailError) valid = false;

    const passwordError = password.length >= 8 ? "" : "Password must be at least 8 characters.";
    setError($password, "#passwordError", passwordError);
    if (passwordError) valid = false;

    if (valid) {
      $("#success").text("Registration successful! Your details passed validation.");
      // For this front-end assignment, add the email to the demo uniqueness list.
      registeredEmails.push(email);
      this.reset();
      $(".invalid").removeClass("invalid");
    }
  });

  // Remove a field's red highlight as soon as the user edits it; submit rechecks it.
  $("input").on("input", function () {
    $(this).removeClass("invalid");
    $("#success").text("");
  });
});
