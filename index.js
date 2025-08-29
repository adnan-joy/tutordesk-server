// Import modules/dependencies
const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const cors = require("cors");
const dotenv = require("dotenv").config();
// Initialize app and port
const app = express();
const port = 3000;

// Use global Middlewares
app.use(express.json());
app.use(
	cors({
		origin: ["http://localhost:5173"],
		credentials: true,
	})
);

// Home route response
app.get("/", (req, res) => {
	res.send(
		"<h1 style='font-family: sans-serif; text-align: center;'>TutorDesk Server</h1>"
	);
});

// Listen to the port
app.listen(port, () => {
	console.log(`TutorDesk server is running on Port-${port}`);
});
