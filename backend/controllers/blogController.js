
const db = require("../config/db");

// CREATE BLOG
const createBlog = async (req, res) => {
    try {
        const { title, category, excerpt, content } = req.body;
        const userId = req.user.id;

        if (!title || !category || !content) {
            return res.status(400).json({
                message: "Title, category and content are required"
            });
        }

        const [result] = await db.query(
            `INSERT INTO blogs
            (title, category, excerpt, content, author, user_id)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [title, category, excerpt, content, req.user.name, userId]
        );

        res.status(201).json({
            message: "Blog published successfully",
            blogId: result.insertId
        });

    } catch (error) {
        console.error("Create Blog Error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// GET ALL BLOGS
const getBlogs = async (req, res) => {
    try {
        const [blogs] = await db.query(
            `SELECT blogs.*, users.name AS author
             FROM blogs
             JOIN users ON blogs.user_id = users.id
             ORDER BY blogs.created_at DESC`
        );

        res.json(blogs);

    } catch (error) {
        console.error("Get Blogs Error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// GET LOGGED-IN USER BLOGS
const getMyBlogs = async (req, res) => {
    try {
        const [blogs] = await db.query(
            `SELECT * FROM blogs
             WHERE user_id = ?
             ORDER BY created_at DESC`,
            [req.user.id]
        );

        res.json(blogs);

    } catch (error) {
        console.error("My Blogs Error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// GET SINGLE BLOG DETAILS
const getBlogById = async (req, res) => {
    try {
        const [blogs] = await db.query(
            `SELECT blogs.*, users.name AS author
             FROM blogs
             JOIN users ON blogs.user_id = users.id
             WHERE blogs.id = ?`,
            [req.params.id]
        );

        if (blogs.length === 0) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.json(blogs[0]);

    } catch (error) {
        console.error("Get Single Blog Error:", error);
        res.status(500).json({
            message: "Server error"
        });
    }
};

// UPDATE BLOG
const updateBlog = async (req, res) => {
    try {
        const { title, category, excerpt, content } = req.body;
        const blogId = req.params.id;
        const userId = req.user.id;

        if (!title || !category || !content) {
            return res.status(400).json({
                message: "Title, category and content are required"
            });
        }

        // Check whether the blog belongs to logged-in user
        const [blogs] = await db.query(
            "SELECT id FROM blogs WHERE id = ? AND user_id = ?",
            [blogId, userId]
        );

        if (blogs.length === 0) {
            return res.status(404).json({
                message: "Blog not found or unauthorized"
            });
        }

        // Update blog details
        await db.query(
            `UPDATE blogs
             SET title = ?, category = ?, excerpt = ?, content = ?
             WHERE id = ? AND user_id = ?`,
            [title, category, excerpt, content, blogId, userId]
        );

        res.json({
            message: "Blog updated successfully"
        });

    } catch (error) {
        console.error("Update Blog Error:", error);
        res.status(500).json({
            message: "Server error"
        });
    }
};


// DELETE BLOG
const deleteBlog = async (req, res) => {
    try {
        const [result] = await db.query(
            "DELETE FROM blogs WHERE id = ? AND user_id = ?",
            [req.params.id, req.user.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Blog not found or unauthorized"
            });
        }

        res.json({ message: "Blog deleted successfully" });

    } catch (error) {
        console.error("Delete Blog Error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = {
    createBlog,
    getBlogs,
    getMyBlogs,
    getBlogById,
    updateBlog,
    deleteBlog
};