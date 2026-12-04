# Aaradhya Puja Booking Dashboard

A full-stack web application for managing Puja bookings through an admin dashboard. It allows administrators to manage devotee bookings, track booking statuses, monitor revenue, and analyze booking performance.

## Features

- **Dashboard Overview:** View total bookings, revenue, pending bookings, and completed bookings.
- **Booking Management:** Create, view, edit, and delete bookings.
- **Search and Filters:** Search bookings and filter by status.
- **Booking Status Management:** Manage Pending, Confirmed, In Progress, and Completed bookings.
- **Analytics Dashboard:** Visualize booking performance using charts.
- **Date-wise Filtering:** Filter analytics using a selected date range.
- **Status Breakdown:** View booking status percentages.
- **CSV Export:** Download booking reports.
- **Refresh Analytics:** Fetch the latest booking information.
- **Responsive UI:** Designed for desktop and smaller screens.

## Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- Recharts
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
aaradhya-puja-dashboard/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Suniltiwari22/aaradhya-puja-dashboard.git
```

### 2. Open the project

```bash
cd aaradhya-puja-dashboard
```

### 3. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

### 4. Setup the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:8000/api
```

Start the frontend:

```bash
npm run dev
```

### 5. Open the application

Open the local URL displayed by Vite in your browser, usually:

```text
http://localhost:5173
```

## Database

This project uses MongoDB for storing Puja booking information.

Make sure MongoDB is connected and the backend environment variables are configured before running the application.

## Screenshots

Add your actual application screenshots here after capturing them.

Suggested screenshots:

- Dashboard Overview
- Booking Management
- Add/Edit Booking Form
- Analytics Dashboard

## Author

**Sunil Tiwari**

GitHub: [Suniltiwari22](https://github.com/Suniltiwari22)

Project Repository: [Aaradhya Puja Booking Dashboard](https://github.com/Suniltiwari22/aaradhya-puja-dashboard)

---

Built with React, Node.js, Express, and MongoDB.
