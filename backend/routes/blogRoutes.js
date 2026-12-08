
const express = require("express");
const router = express.Router();

const {
    createBlog,
    getBlogs,
    getMyBlogs,
    getBlogById,
    deleteBlog
} = require("../controllers/blogController");

const authMiddleware = require("../middleware/authMiddleware");

// Create a new blog
router.post("/", authMiddleware, createBlog);

// Get all blogs
router.get("/", getBlogs);

// Get logged-in user's blogs
router.get("/my-blogs", authMiddleware, getMyBlogs);

// Get single blog details
router.get("/:id", getBlogById);

// Delete a blog
router.delete("/:id", authMiddleware, deleteBlog);

module.exports = router;
