// Handle contact form submission

document.getElementById("contactForm").addEventListener("submit", function(event) {

  event.preventDefault();

  let name = document.getElementById("name").value;

  let email = document.getElementById("email").value;

  let message = document.getElementById("message").value;

  // Show confirmation message

  document.getElementById("formMessage").textContent =

    "Thank you, " + name + "! Your message has been received.";

  // Clear form

  document.getElementById("contactForm").reset();

});