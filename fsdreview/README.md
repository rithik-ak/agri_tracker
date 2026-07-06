# 🌱 Agri Tracker — Smart Agriculture Management Platform

A full-stack MERN application for farmers to track expenses, income, weather, market prices, chat with AI, and connect with other farmers.

---

## 🗂️ Project Structure

```
fsdreview/
├── server/                  # Express.js Backend
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   ├── weatherController.js
│   │   ├── marketController.js
│   │   ├── chatbotController.js
│   │   └── communityController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Transaction.js
│   │   ├── Message.js
│   │   └── ChatbotHistory.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── transactions.js
│   │   ├── weather.js
│   │   ├── market.js
│   │   ├── chatbot.js
│   │   └── community.js
│   ├── middleware/auth.js
│   ├── .env
│   └── server.js
│
└── client/                  # React + Vite Frontend
    └── src/
        ├── components/
        │   ├── Layout.jsx
        │   └── ProtectedRoute.jsx
        ├── context/
        │   ├── AuthContext.jsx
        │   └── SocketContext.jsx
        ├── pages/
        │   ├── Landing.jsx
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── Dashboard.jsx
        │   ├── Transactions.jsx
        │   ├── Analytics.jsx
        │   ├── Weather.jsx
        │   ├── Market.jsx
        │   ├── Community.jsx
        │   ├── Chatbot.jsx
        │   └── Profile.jsx
        └── services/api.js
```

---

## ⚙️ Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- npm v9+

---

## 🚀 Installation & Setup

### 1. Clone / Navigate to project
```bash
cd fsdreview
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Configure Backend Environment
Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/agritracker
JWT_SECRET=agritracker_super_secret_jwt_key_2024
OPENWEATHER_API_KEY=your_openweather_api_key_here
CLIENT_URL=http://localhost:5173
```

> **Get a free OpenWeather API key** at https://openweathermap.org/api  
> The app works with mock weather data if no key is provided.

### 4. Install Frontend Dependencies
```bash
cd ../client
npm install
```

---

## ▶️ Running the Project

### Terminal 1 — Start Backend
```bash
cd server
npm run dev
```
Server runs at: http://localhost:5000

### Terminal 2 — Start Frontend
```bash
cd client
npm run dev
```
Frontend runs at: http://localhost:5173

---

## 🔑 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Get user profile |
| PUT | /api/auth/profile | Update profile |
| GET | /api/transactions | Get all transactions |
| POST | /api/transactions | Create transaction |
| PUT | /api/transactions/:id | Update transaction |
| DELETE | /api/transactions/:id | Delete transaction |
| GET | /api/transactions/summary | Get financial summary |
| GET | /api/transactions/analytics | Monthly analytics |
| GET | /api/weather | Get weather data |
| GET | /api/market | Get crop prices |
| POST | /api/chatbot/chat | AI chatbot response |
| GET | /api/chatbot/history | Chat history |
| GET | /api/community/users | List all farmers |
| GET | /api/community/messages/:userId | Get messages |
| POST | /api/community/messages | Send message |

---

## ✨ Features

- 🔐 JWT Authentication with bcrypt password hashing
- 📊 Dashboard with income/expense charts (Recharts)
- 💰 Full CRUD transaction tracker with categories
- 📈 Monthly/yearly profit-loss analytics with pie & bar charts
- 🌤️ Weather module with 5-day forecast & farming alerts
- 🛒 Agricultural market prices with search & filter
- 🤖 AI Farming Chatbot with knowledge base
- 💬 Real-time community chat with Socket.io
- 👤 Farmer profile management
- 📱 Fully responsive with Tailwind CSS

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| HTTP | Axios |
| Real-time | Socket.io |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Icons | Lucide React |
