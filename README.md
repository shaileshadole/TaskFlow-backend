# 📝 ToDo App - Backend

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=node.js) 
![Express.js](https://img.shields.io/badge/Express.js-4.x-lightgrey?logo=express) 
![MongoDB](https://img.shields.io/badge/MongoDB-6.x-brightgreen?logo=mongodb) 
![Render](https://img.shields.io/badge/Deployed%20on-Render-blue?logo=render)

This is the **backend API** for the ToDo App, built with **Node.js, Express.js, and MongoDB**.  
It provides REST APIs for managing tasks (CRUD operations).  

The backend is deployed on **Render**, and the frontend is deployed separately on **Vercel**.

---

## 🚀 Features

- User authentication (JWT-based login/signup)
- Create, Read, Update, and Delete (CRUD) tasks
- MongoDB database integration
- Secure environment variable handling
- RESTful API design

---

## 🛠️ Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB + Mongoose** - Database & ODM
- **JWT** - Authentication
- **Render** - Deployment

---

## 📂 Project Structure
```
TaskFlow-backend/
├── controllers/ 
│ ├── task.controller.js
│ └── user.controller.js
│
├── data/
│ ├── config.env
│ └── database.js
│
├── middlewares/
│ ├── auth.middleware.js
│ └── error.middleware.js
│
├── models/
│ ├── task.model.js
│ └── user.model.js
│
├── routes/ 
│ ├── task.routes.js
│ └── user.routes.js
│
├── utils/ 
│ └── features.utils.js
│
├── .gitignore
├── app.js 
├── server.js 
├── package.json
└── package-lock.json 

```

---

## ⚙️ Installation & Setup

Clone the repository:

```bash
git clone https://github.com/shaileshadole/TaskFlow-backend.git
cd TaskFlow-backend
```

Install dependencies:
```
npm install
```

Create a .env file in the root folder and add:
```
PORT=5000
MONGO_URI=your-mongodb-uri
JWT_SECRET=your-secret-key
```

Run locally:
```
npm start
```


**Deploy 🚀**

🔗 Related Repositories
Frontend (Vercel): [todo-frontend](https://github.com/shaileshadole/TaskFlow-frontend)


## 🧑‍💻 Author

**Shailesh Adole**  
GitHub: [shaileshadole](https://github.com/shaileshadole)

---

## 🚀 Let's Connect

- 🌐 [LinkedIn](https://www.linkedin.com/in/shailesh-adole-01306a303/)
- ✉️ [Email](adoleshailesh2@gmail.com)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
