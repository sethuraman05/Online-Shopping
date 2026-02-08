function subscribe() {
  const email = document.getElementById("email").value;
  const message = document.getElementById("message");

  if (!email || !email.includes("@gmail.com")) {
    message.style.color = "red";
    message.innerText = "Please enter a valid email address";
    return;
  }

  message.style.color = "green";
  message.innerText = "Thanks ";
}
