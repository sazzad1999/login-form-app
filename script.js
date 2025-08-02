function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (username === "" || password === "") {
    message.textContent = "Please enter both fields.";
    message.style.color = "red";
    return;
  }

  // Dummy check (you can customize)
  if (username === "admin" && password === "1234") {
    message.textContent = "Login successful!";
    message.style.color = "green";
  } else {
    message.textContent = "Invalid credentials.";
    message.style.color = "red";
  }
}
