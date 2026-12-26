require("dotenv").config();

const express = require("express");
const ListingRoutes = require("./ListingRoutes.js");
const connectDB = require("./db.js");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World! I am Working");
});

app.use("/api/listings", ListingRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server running on port", PORT);
    });
}).catch((error) => {
    console.log("Database connection failed:", error.message);
});