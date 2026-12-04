# InkSpace – Responsive Blog Application

A responsive multi-page blog application built with **HTML, CSS and Vanilla JavaScript**.

## Pages included
1. **Home** – landing page with sample stories and community call-to-action.
2. **Login** – sign in with a registered email and password.
3. **Register** – create a user account.
4. **Dashboard** – view your published stories and delete your own posts.
5. **Create Blog** – write and publish a story with title, category, description and content.

## Features
- Responsive layout for desktop, tablet and mobile.
- Mobile navigation menu.
- Registration and login form validation.
- Browser `localStorage` used to save demo users, login session and blog posts.
- Create and delete blog posts.
- Three sample posts appear on the home page.

## How to run
1. Extract the ZIP file.
2. Open the `Frontend_Blog_Application` folder in Visual Studio Code.
3. Open `index.html` in your browser, or use the **Live Server** extension in VS Code.
4. Register a new account, log in, open **Create a blog**, and publish a story.
5. Open **Dashboard** to see and manage your stories.

## Project structure
```text
Frontend_Blog_Application/
├── index.html
├── login.html
├── register.html
├── dashboard.html
├── create-blog.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Important note
This is a front-end learning/demo project. Account details and posts are stored only in the current browser using `localStorage`. It is not a production authentication system and does not use a backend or database. Do not use a real or reused password.

## Objective coverage
- Set up local development environment: VS Code + browser (Live Server recommended).
- Learn and apply HTML, CSS and JavaScript basics.
- Design a responsive Blog Application interface.
- Create Home, Login, Register, Dashboard and Create Blog pages.
