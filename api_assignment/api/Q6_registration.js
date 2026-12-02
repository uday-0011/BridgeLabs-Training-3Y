const USERS_API = "http://localhost:3006/users";
const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  message.textContent = "Checking email...";

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  if (!name || !email || password.length < 8) {
    message.textContent = "Enter a name, valid email, and password of at least 8 characters.";
    return;
  }

  try {
    // First GET to check whether the email is already present.
    const existing = await axios.get(USERS_API, { params: { email: email } });
    if (existing.data.length > 0) {
      message.textContent = "Email already registered.";
      return;
    }

    // Only a new email is sent to the API using POST.
    await axios.post(USERS_API, { name: name, email: email, password: password });
    message.textContent = "Registration successful!";
    form.reset();
  } catch (error) {
    message.textContent = "Registration failed. Make sure JSON Server is running.";
  }
});
