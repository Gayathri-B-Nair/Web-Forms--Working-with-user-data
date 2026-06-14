const form = document.getElementById("form");
const error = document.getElementById("error");

function showForm() {
  document.getElementById("home").style.display = "none";
  document.getElementById("formBox").style.display = "flex";
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  error.textContent = ""; // clear previous errors

  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;

  if (password.length < 6) {
    error.textContent = "Password must be at least 6 characters";
    return;
  }

  if (password !== confirm) {
    error.textContent = "Passwords do not match!";
    return;
  }

  form.reset(); // clean form

  document.getElementById("formBox").style.display = "none";
  document.getElementById("success").style.display = "flex";
});