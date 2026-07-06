# Agriculture Expense Tracker (MERN Stack)

A comprehensive web application for farmers to track expenses and income, managing their agricultural finances efficiently.

## Features

- **User Authentication**: Secure Login/Register with JWT.
- **Dashboard**: Visual analytics of Income vs Expenses, Category breakdown, and Monthly trends.
- **Expense Tracking**: Log expenses by Crop, Season, and Category.
- **Income Tracking**: Log income sources by Crop and Season.
- **Settings**: Manage Crops and Seasons metadata.
- **Responsive UI**: Built with React and Tailwind CSS.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Chart.js, React Router.
- **Backend**: Node.js, Express.js, MongoDB, Mongoose.
- **Authentication**: JWT, bcryptjs.

## Setup Instructions

### Prerequisites
- Node.js installed.
- MongoDB installed and running locally.

### Installation

1. **Clone the repository** (if applicable).

2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   ```
   - Make sure MongoDB is running.
   - Edit `.env` if needed.
   - Start the server:
   ```bash
   npm run dev
   ```

3. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the App**:
   - Open browser at `http://localhost:5173`.

## API Endpoints

- `POST /api/users`: Register
- `POST /api/users/login`: Login
- `GET /api/dashboard`: Get dashboard stats
- `GET/POST /api/expenses`: Manage expenses
- `GET/POST /api/incomes`: Manage incomes
- `GET/POST /api/crops`: Manage crops
- `GET/POST /api/seasons`: Manage seasons

## License

MIT
