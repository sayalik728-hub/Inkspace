# InkSpace – Full Stack Blog Application

InkSpace is a responsive Full Stack Blog Application where users can register, log in, create and publish blog posts, explore stories, and manage their own content through a personal dashboard.

Built using HTML, CSS, JavaScript, Node.js, Express.js, and MySQL.

## Features

- User Registration and Login
- Secure Password Hashing using bcryptjs
- JWT-based Authentication
- Protected Dashboard
- User Profile Display
- Create and Publish Blog Posts
- View All Published Blogs
- View Individual Blog Details
- Search Blogs by Title
- Filter Blogs by Category
- Edit and Update Blog Posts
- Delete Own Blog Posts
- User-specific Blog Dashboard
- Logout Functionality
- Responsive User Interface
- MySQL Database Integration

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MySQL

**Authentication & Security**
- bcryptjs
- JSON Web Token (JWT)

**Development Tools**
- Visual Studio Code
- MySQL Workbench
- Git and GitHub
- Live Server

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
│   ├── edit-blog.html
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
│   └── .env (not included in GitHub)
│
└── README.md
```

## Database

InkSpace uses MySQL to store:

- User information
- Blog posts
- Blog author and user relationships

Passwords are hashed before being stored in the database. JWT is used for authenticated API requests.

## How to Run the Project Locally

### 1. Clone the Repository

```bash
git clone https://github.com/sayalik728-hub/Inkspace.git
```

### 2. Navigate to Backend

```bash
cd Inkspace/backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder and add your MySQL database configuration and JWT secret.

Example:

```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=inkspace_db
JWT_SECRET=your_secret_key
PORT=5000
```

Use your actual local MySQL credentials. Never upload your `.env` file or secrets to GitHub.

### 5. Start MySQL

Make sure your MySQL server is running and the `inkspace_db` database and required tables are created.

### 6. Start Backend Server

```bash
npm start
```

The backend server runs at:

```text
http://localhost:5000
```

### 7. Run Frontend

- Open the `Frontend_Blog_Application` folder in Visual Studio Code.
- Open `index.html` using the Live Server extension.
- Make sure the backend server and MySQL service are running.


## Project Screenshots

### Home Page
![Home Page](Frontend_Blog_Application/Screenshots/Screenshot 2026-12-12 133236.png)

### Register Page
![Register Page](Frontend_Blog_Application/Screenshots/Screenshot 2026-12-12 133519.png)

### Login Page
![Login Page](Frontend_Blog_Application/Screenshots/Screenshot 2026-12-12 133551.png)

### User Dashboard
![Dashboard](Frontend_Blog_Application/Screenshots/Screenshot 2026-12-12 133617.png)

### Blog Details
![Blog Details](Frontend_Blog_Application/Screenshots/Screenshot 2026-12-12 133642.png)



## Learning Outcomes

Through this project, I gained practical experience in:

- Building a full-stack web application.
- Connecting frontend and backend using REST APIs.
- Integrating Node.js with MySQL.
- Implementing JWT-based authentication.
- Securing passwords using bcryptjs.
- Performing CRUD operations.
- Managing user-specific data.
- Implementing search and category filtering.
- Testing and debugging web applications.

## GitHub Repository

[InkSpace – Full Stack Blog Application](https://github.com/sayalik728-hub/Inkspace)

---

**Developed as a learning project to strengthen practical Full Stack Web Development skills.**