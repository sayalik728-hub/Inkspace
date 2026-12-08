# InkSpace – Full Stack Blog Application

InkSpace is a responsive Full Stack Blog Application that allows users to register, log in, create blog posts, view published stories, and manage their own blogs.

This project is built using HTML, CSS, JavaScript, Node.js, Express.js, and MySQL.

## Features

- User Registration and Login
- Secure Password Hashing using bcrypt
- JWT-based User Authentication
- Create and Publish Blog Posts
- View All Published Blogs
- View Individual Blog Details
- Personal User Dashboard
- View Your Own Blog Posts
- Delete Your Own Blog Posts
- Responsive User Interface
- MySQL Database Integration

## Technologies Used

**Frontend:**
- HTML5
- CSS3
- JavaScript

**Backend:**
- Node.js
- Express.js
- REST API

**Database:**
- MySQL

**Authentication & Security:**
- bcryptjs
- JSON Web Token (JWT)

## Project Structure

```text
InkSpace/
│
├── Frontend_Blog_Application/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── create-blog.html
│   ├── blog-details.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── blogController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── blogRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── Readme.md
```

## Database

The application uses MySQL to store:

- User information
- Blog posts
- Blog author and user relationships

Passwords are hashed before being stored in the database.

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/sayalik728-hub/Inkspace.git
```

### 2. Install Backend Dependencies

```bash
cd Inkspace/backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder and configure your MySQL database credentials and JWT secret.

Do not upload your `.env` file to GitHub.

### 4. Start the Backend Server

```bash
npm start
```

The backend server runs on:

```text
http://localhost:5000
```

### 5. Run the Frontend

Open the `Frontend_Blog_Application` folder in Visual Studio Code.

Run `index.html` using the Live Server extension.

Make sure the backend server and MySQL service are running.

## Learning Outcomes

Through this project, I learned:

- How frontend and backend communicate using APIs.
- How to connect a Node.js application with MySQL.
- How to implement user authentication.
- How to use JWT for protected routes.
- How to perform database operations using SQL.
- How to build and test REST APIs.
- How to manage blog posts using CRUD operations.

## GitHub Repository

[InkSpace – Full Stack Blog Application](https://github.com/sayalik728-hub/Inkspace)

---

**Developed as a learning project to improve practical Full Stack Web Development skills.**