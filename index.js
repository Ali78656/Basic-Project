// const express = require("express");
// const users = require("./MOCK_DATA.json");
//  const mongoose = require("mongoose");
// const fs = require("fs");

// const port = 8000;
// const app = express();

// //Midleware plugin
// app.use(express.urlencoded({ extended: false }));

// app.use((req, res, next) => {
//   fs.appendFile(
//     "log.txt",
//     `\n${Date.now()}:${req.method}:${req.path}:${req.ip}`,
//     (err, data) => {
//       next();
//     }
//   );
// });

// app.use((req, res, next) => {
//   console.log("Hello from middleware 1");
//   next();
// });

// app.use((req, res, next) => {
//   console.log("Hello from middleware 2");
//   next();
// });

// //Routes
// app.get("/api/users", (req, res) => {
//   res.setHeader('X-name',"Ali Hassan")
//   return res.json(users);
// });

// app.get("/users", (req, res) => {
//   const html = `
//     <ul>
//       ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
//     </ul>
//   `;
//   return res.send(html);
// });

// app
//   .route("/api/users/:id")
//   .get((req, res) => {
//     const id = Number(req.params.id);
//     const user = users.find((user) => user.id === id);
//     return res.json(user);
//   })
//   .put((req, res) => {
//     // Edit user with id
//     return res.json({ status: "pending" });
//   })
//   .delete((req, res) => {
//     // Delete user with id
//     return res.json({ status: "pending" });
//   });

// app.post("/api/users", (req, res) => {
//   const body = req.body;
//   users.push({ ...body, id: users.length + 1 });
//   fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
//     return res.status(201).json({ status: "success", id: users.length });
//   });
// });

// app.listen(port, () => {
//   console.log(`Server is running on Port ${port}`);
// });


// With MONGOOSE
// This code sets up an Express server with MongoDB using Mongoose to manage user data.

const express = require("express");
const { MongoDB } = require("./connection");
const { logRequest } = require("./middlewares");
const User = require("./routes/user"); // Assuming you have a User model defined in models/user.js
const app = express();
const Port = 8000;

// 🔌 Connect to MongoDB
MongoDB("mongodb://localhost:27017/userApp")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// 🔧 Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(logRequest("log.txt")); // Use the logRequest middleware to log requests

// Use the user routes defined in routes/user.js
app.use("/api/users", User);
// Start the server
app.listen(Port, () => {
  console.log(`🚀 Server is running on http://localhost:${Port}`);
});
