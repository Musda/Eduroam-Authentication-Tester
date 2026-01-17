# Eduroam Authentication Tester with Admin Dashboard

A modernized, secure, and scalable web application for testing Eduroam RADIUS authentication with a comprehensive admin dashboard for monitoring statistics and request logs.

## Features

- ✅ Modern frontend with responsive design (React + Tailwind CSS)
- ✅ Backend server (Node.js + Express) handling EAP-PEAP MSCHAPv2 and EAP-TTLS PAP authentication
- ✅ SQLite database for storing test results, timestamps, and client info
- ✅ Admin dashboard with real-time statistics and detailed request logs
- ✅ Secure credential handling (no storage of passwords)
- ✅ CORS and input sanitization for security
- ✅ Deployment-ready structure

## Project Structure

```
eduroam-test/
├── frontend/              # React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       ├── App.jsx
│       └── index.js
├── backend/               # Node.js backend
│   ├── server.js          # Main server
│   ├── routes/
│   │   ├── auth.js        # Authentication endpoint
│   │   └── admin.js       # Admin API endpoints
│   ├── controllers/
│   │   └── authController.js
│   ├── db/
│   │   └── init.sql       # Database schema
│   └── utils/
│       └── eapolTest.js   # EAPOL test executor
├── database.db            # SQLite database file
├── .env                   # Environment variables
├── package.json           # Backend dependencies
├── frontend/package.json  # Frontend dependencies
└── README.md
```

## How to Run

1. Install dependencies:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. Initialize database:
   ```bash
   sqlite3 database.db < backend/db/init.sql
   ```

3. Set Radius Server
   ```
   nano backend/.env
   ```
   Set your radius server address and credential

4. Start backend:
   ```bash
   cd backend && npm start
   ```

5. Start frontend:
   ```bash
   cd frontend && npm start
   ```

6. Access frontend at http://localhost:3000
7. Access admin dashboard at http://localhost:3000/admin
