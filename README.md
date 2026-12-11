Scatch-Shopping-Project
Simple E-Commerce Shopping Website A clean, user-friendly online shopping web application built to showcase essential e-commerce workflows. Users can browse a catalog of products, filter items, manage a dynamic shopping cart, and complete a simulated checkout process with a responsive layout.

Sketch Shop E-Commerce Web Application

![Node.js](https://shields.io)
![Express.js](https://shields.io)
![MongoDB](https://shields.io)
![EJS](https://shields.io)
![JavaScript](https://shields.io)
![HTML5](https://shields.io)
![CSS3](https://shields.io)

A full-stack, lightweight e-commerce shopping web application built with **Node.js**, **Express**, **MongoDB**, and **EJS**. It features secure user authentication, dynamic server-side rendering, and an interactive shopping cart experience.



Key Features

* 🔐 **Secure User Authentication:** User registration and login powered by **bcrypt** password hashing, **JWT (JSON Web Tokens)**, and **express-session**.
* 🏪 **Dynamic Product Catalog:** Server-rendered **EJS** views displaying products stored in **MongoDB**.
* 🛒 **Interactive Shopping Cart:** Add items to cart, update product quantities, remove items, and view real-time total price calculations.
* ⚡ **Flash Notifications & Feedback:** Smooth user alerts for login status, cart updates, and error handling.
* 📱 **Responsive UI:** Clean, modern layout styled with **HTML5**, **CSS3**, and client-side **JavaScript**.

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, Vanilla JavaScript, EJS Templating Engine
* **Backend:** Node.js, Express.js
* **Database:** MongoDB & Mongoose ODM
* **Authentication & Security:** `bcrypt`, `jsonwebtoken` (JWT), `express-session`, `cookie-parser`

---

📂 Project Structure

text
sketch-shop/
├── config/          # Database connection & environment configs
├── controllers/     # Route logic (auth, shop, cart)
├── middlewares/     # JWT & session verification (e.g., isLoggedIn)
├── models/          # Mongoose schemas (User, Product)
├── public/          # Static assets (CSS, client JS, images)
├── routes/          # Express route definitions
├── views/           # EJS templates (shop, cart, login, register)
├── .env             # Environment variables
├── app.js           # Main application entry point
└── package.json     # Project dependencies
```

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com
cd your-repo-name
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory and add the following:
```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
SESSION_SECRET=your_session_secret_key
```

### 4. Run the Application
```bash
node app.js
# Or with nodemon for development:
npx nodemon app.js
```
Open your browser and visit `http://localhost:3000`.

---

## 📸 Screenshots

> *Add screenshots of your Shop Page, Login/Register Page, and Cart Page here.*

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to fork this repository and submit a pull request.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
