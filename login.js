const studentAccounts = [
    {lrn: "123456789012", password: "passkey", redirect: "student1.html"},

]
const loginForm = document.getElementById("login-form");
const lrnInput = document.getElementById("user-id");
const passwordInput = document.getElementById("password");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const enteredLRN = lrnInput.value.trim();
  const enteredPassword = passwordInput.value;

  // Find the account that matches both the entered LRN and password
  const account = studentAccounts.find((student) =>
    student.lrn === enteredLRN && student.password === enteredPassword
  );

  if (!account) {
    alert("Invalid LRN or password.");
    passwordInput.select();
    return;
  }

  window.location.href = account.redirect;
});