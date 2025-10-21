const socket = io();

const form = document.getElementById("feedbackForm");
const message = document.getElementById("message");
const number = document.getElementById("number");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const course = document.getElementById("course").value;
  const feedback = document.getElementById("feedback").value;

  // Emit form data to the server
  socket.emit("posting_form", {
    name: name,
    email: email,
    course: course,
    feedback: feedback
  });
});

// Listen for messages from server
socket.on("updated_message", function (data) {
  message.innerText = data;
});

socket.on("id_number", function (num) {
  number.innerText = "Random generated id number is: " + num;
});
