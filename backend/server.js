
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");

const db = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);

app.get("/", (req, res) => {
    res.send("InkSpace Backend is running!");
});
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "InkSpace server is healthy"
    });
});
async function startServer() {
    try {
        const connection = await db.getConnection();

        console.log("MySQL Database Connected Successfully!");

        connection.release();

       const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

    } catch (error) {
        console.log("Database Connection Failed:", error.message);
    }
}

startServer();
