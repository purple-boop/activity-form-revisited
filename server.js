const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

app.use(express.static(__dirname + "/public"));


app.get("/", function (req, res) {
  res.render("index");
});

// socket.io connection
io.on("connection", function (socket) {
  console.log("A user connected.");

  socket.on("posting_form", function (data) {
    const message = "You emitted the following information: " +
      "\nName: " + data.name +
      "\nEmail: " + data.email +
      "\nCourse: " + data.course +
      "\nFeedback: " + data.feedback;

    // generate random number bet 1 and 1000
    const randomNum = Math.floor(Math.random() * 1000) + 1;

    // emit the results back to the client
    socket.emit("updated_message", message);
    socket.emit("id_number", randomNum);
  });
});

http.listen(8000, function () {
  console.log("Server running on http://localhost:8000");
});

