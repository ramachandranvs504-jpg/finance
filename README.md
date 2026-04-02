# Finance Dashboard Backend API

A clean, modular Node.js backend system for a Finance Dashboard application built with Express, TypeScript, MongoDB, and JWT authentication.

## 📋 Table of Contents

- [Live Demo](#-live-demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Running the Server](#running-the-server)
- [API Documentation](#api-documentation)
- [Sample Data](#sample-data)
- [Authentication & Authorization](#authentication--authorization)
- [Database Schema](#database-schema)
- [Error Handling](#error-handling)
- [Deployment](#deployment)
- [Examples](#examples)

## 🌐 Live Demo

**Try the API now**: https://finance-dashboard-backend-production.railway.app/api-docs

### Test Credentials
```
Admin:    admin@financedashboard.com / AdminPassword123!
Analyst:  analyst@financedashboard.com / AnalystPassword123!
Viewer:   viewer@financedashboard.com / ViewerPassword123!
```

### Quick Demo Steps
1. Open: https://finance-dashboard-backend-production.railway.app/api-docs
2. Click **"Authorize"** button
3. Login with Admin credentials above
4. Test any endpoint with **"Try it out"**

See [LIVE_DEMO_GUIDE.md](./LIVE_DEMO_GUIDE.md) for detailed demo instructions.

Deploy your own instance in 10 minutes with [RAILWAY_DEPLOYMENT.md](./RAILWAY_DEPLOYMENT.md).

## ✨ Features

### 1. **User & Role Management**
- Create, read, update, and delete users
- Three roles: Viewer, Analyst, Admin
- User activation/deactivation
- Role-based access control (RBAC)

### 2. **JWT Authentication**
- Secure login with JWT tokens
- Token-based request authorization
- Automatic token extraction from Authorization headers
- Configurable token expiration

### 3. **Financial Records Management**
- Create, read, update, and delete financial records
- Support for income and expense categorization
- Filtering by date range, type, and category
- Soft delete for data protection
- Timestamps for all records

### 4. **Dashboard Analytics**
- Total income, expenses, and net balance
- Category-wise expense/income breakdown
- Monthly trends analysis
- Recent transactions view

### 5. **RBAC (Role-Based Access Control)**
- Viewer: Read-only access
- Analyst: Read + analytics + create/update records
- Admin: Full CRUD access for users and records

### 6. **Data Validation & Error Handling**
- Joi schema validation for all inputs
- Consistent error response format
- Proper HTTP status codes
- Centralized error handler

### 7. **Security**
- Password hashing with bcryptjs
- Helmet for security headers
- CORS support
- Input sanitization

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Web Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Password Security**: bcryptjs
- **Validation**: Joi
- **Security**: Helmet, CORS

## 📁 Project Structure

```
finance-dashboard-backend/
├── src/
│   ├── config/
│   │   ├── index.ts              # Configuration loader
│   │   └── database.ts           # MongoDB connection
│   ├── controllers/
│   │   ├── userController.ts     # User request handlers
│   │   └── recordController.ts   # Record request handlers
│   ├── services/
│   │   ├── userService.ts        # User business logic
│   │   └── recordService.ts      # Record business logic
│   ├── models/
│   │   ├── User.ts               # User schema
│   │   └── Record.ts             # Financial record schema
│   ├── routes/
│   │   ├── userRoutes.ts         # User API routes
│   │   └── recordRoutes.ts       # Record API routes
│   ├── middlewares/
│   │   ├── auth.ts               # JWT & RBAC middleware
│   │   └── errorHandler.ts       # Error handling middleware
│   ├── validators/
│   │   ├── userValidator.ts      # User input validation
│   │   └── recordValidator.ts    # Record input validation
│   ├── utils/
│   │   ├── jwt.ts                # JWT utilities
│   │   ├── password.ts           # Password hashing utilities
│   │   ├── errors.ts             # Custom error classes
│   │   └── response.ts           # Response wrapper
│   ├── app.ts                    # Express app setup
│   └── index.ts                  # Server entry point
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

## 🚀 Installation

### Prerequisites
- Node.js >= 16
- npm or yarn
- MongoDB (local or Atlas)

### Steps

1. **Clone the repository**
```bash
# Navigate to project directory
cd finance-dashboard-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
# Copy .env.example to .env
cp .env.example .env

# Edit .env with your configuration
```

4. **Configure MongoDB**

   **Option 1: Local MongoDB**
   ```bash
   # Ensure MongoDB is running
   mongod
   ```

   **Option 2: MongoDB Atlas (Cloud)**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/finance_dashboard?retryWrites=true
   ```

## ⚙️ Configuration

Update `.env` file with your settings:

```env
# Server
PORT=3000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/finance_dashboard

# JWT
JWT_SECRET=your_super_secret_key_change_in_production
JWT_EXPIRY=7d

# Rate Limiting
RATE_LIMIT_WINDOW_MS=15000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=debug
```

⚠️ **Important**: In production, use strong JWT_SECRET and secure MongoDB credentials.

## 🚀 Quick Start

### 1. Start MongoDB
```bash
# If using local MongoDB
mongod
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

Server will be available at `http://localhost:3000`

### 4. Access API Documentation
Open your browser and navigate to:
```
http://localhost:3000/api-docs
```

This provides interactive Swagger UI documentation with the ability to test all endpoints directly from your browser.

### 5. (Optional) Load Sample Data
```bash
npm run seed
```

This will populate the database with sample users and financial records for testing.

## 🏃 Running the Server

### Development Mode (with hot reload)
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Check Server Health
```bash
# Using curl
curl http://localhost:3000/health

# Expected response
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.123Z",
  "uptime": 45.789
}
```

## 📚 Features Overview

### User Roles and Permissions

| Feature | Viewer | Analyst | Admin |
|---------|--------|---------|-------|
| View records | ✓ | ✓ | ✓ |
| Create records | ✗ | ✓ | ✓ |
| Update records | ✗ | ✓ | ✓ |
| Delete records | ✗ | ✓ | ✓ |
| View analytics | ✗ | ✓ | ✓ |
| Manage users | ✗ | ✗ | ✓ |
| View all records | ✗ | ✗ | ✓ |

## 📖 API Documentation

### Interactive Swagger UI

The API documentation is available in two formats:

#### 1. **Live Interactive Documentation** (Recommended)
```
http://localhost:3000/api-docs
```

Access this URL in your browser to:
- View all endpoints with detailed descriptions
- See request/response schemas with examples
- Test API endpoints directly from your browser
- Copy curl commands for terminal use
- View authentication requirements

#### 2. **API Index Endpoint**
```bash
curl http://localhost:3000/api

# Response
{
  "message": "Finance Dashboard API",
  "version": "1.0.0",
  "documentation": "/api-docs",
  "endpoints": {
    "auth": "/api/users/login",
    "users": "/api/users",
    "records": "/api/records",
    "dashboard": "/api/records/dashboard/*"
  }
}
```

### Base URL
```
http://localhost:3000/api
```

### Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 👤 User Management APIs

### 1. Login
**Endpoint**: `POST /users/login`

**Access**: Public

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response** (201):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "Analyst",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

### 2. Create User (Admin only)
**Endpoint**: `POST /users`

**Access**: Admin

**Request Headers**:
```
Authorization: Bearer <admin_token>
```

**Request Body**:
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "securepassword123",
  "role": "Analyst",
  "status": "active"
}
```

**Response** (201):
```json
{
  "success": true,
  "statusCode": 201,
  "message": "User created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "role": "Analyst",
    "status": "active",
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:00:00Z"
  },
  "timestamp": "2024-01-15T11:00:00Z"
}
```

---

### 3. Get All Users (Admin only)
**Endpoint**: `GET /users?page=1&limit=10&role=Analyst&status=active`

**Access**: Admin

**Query Parameters**:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Records per page (default: 10)
- `role` (optional): Filter by role (Viewer, Analyst, Admin)
- `status` (optional): Filter by status (active, inactive)

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Users fetched successfully",
  "data": {
    "users": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Jane Smith",
        "email": "jane@example.com",
        "role": "Analyst",
        "status": "active",
        "createdAt": "2024-01-15T11:00:00Z",
        "updatedAt": "2024-01-15T11:00:00Z"
      }
    ],
    "total": 1,
    "page": 1,
    "totalPages": 1
  },
  "timestamp": "2024-01-15T11:00:00Z"
}
```

---

### 4. Get User by ID
**Endpoint**: `GET /users/:id`

**Access**: Authenticated (any role)

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User fetched successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "role": "Analyst",
    "status": "active",
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:00:00Z"
  },
  "timestamp": "2024-01-15T11:00:00Z"
}
```

---

### 5. Update User (Admin only)
**Endpoint**: `PUT /users/:id`

**Access**: Admin

**Request Body**:
```json
{
  "name": "Jane Doe",
  "email": "jane.doe@example.com",
  "role": "Admin",
  "status": "active"
}
```

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Jane Doe",
    "email": "jane.doe@example.com",
    "role": "Admin",
    "status": "active",
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:30:00Z"
  },
  "timestamp": "2024-01-15T11:30:00Z"
}
```

---

### 6. Change User Status (Admin only)
**Endpoint**: `PATCH /users/:id/status`

**Access**: Admin

**Request Body**:
```json
{
  "status": "inactive"
}
```

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User inactive successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "role": "Analyst",
    "status": "inactive",
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:45:00Z"
  },
  "timestamp": "2024-01-15T11:45:00Z"
}
```

---

### 7. Delete User (Admin only)
**Endpoint**: `DELETE /users/:id`

**Access**: Admin

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User deleted successfully",
  "timestamp": "2024-01-15T11:50:00Z"
}
```

---

## 💰 Financial Records APIs

### 1. Create Record
**Endpoint**: `POST /records`

**Access**: Analyst, Admin

**Request Body**:
```json
{
  "amount": 50.00,
  "type": "expense",
  "category": "Groceries",
  "date": "2024-01-15T10:30:00Z",
  "notes": "Weekly grocery shopping"
}
```

**Response** (201):
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Record created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "amount": 50.00,
    "type": "expense",
    "category": "Groceries",
    "date": "2024-01-15T10:30:00Z",
    "notes": "Weekly grocery shopping",
    "createdBy": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Jane Smith",
      "email": "jane@example.com"
    },
    "isDeleted": false,
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:00:00Z"
  },
  "timestamp": "2024-01-15T11:00:00Z"
}
```

---

### 2. Get All Records
**Endpoint**: `GET /records?page=1&limit=10&type=expense&category=Groceries&startDate=2024-01-01&endDate=2024-01-31`

**Access**: All authenticated users

**Query Parameters**:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Records per page (default: 10)
- `type` (optional): Filter by type (income, expense)
- `category` (optional): Filter by category
- `startDate` (optional): Filter from this date (ISO format)
- `endDate` (optional): Filter until this date (ISO format)

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Records fetched successfully",
  "data": {
    "records": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "amount": 50.00,
        "type": "expense",
        "category": "Groceries",
        "date": "2024-01-15T10:30:00Z",
        "notes": "Weekly grocery shopping",
        "createdBy": {
          "_id": "507f1f77bcf86cd799439012",
          "name": "Jane Smith",
          "email": "jane@example.com"
        },
        "isDeleted": false,
        "createdAt": "2024-01-15T11:00:00Z",
        "updatedAt": "2024-01-15T11:00:00Z"
      }
    ],
    "total": 1,
    "page": 1,
    "totalPages": 1
  },
  "timestamp": "2024-01-15T11:00:00Z"
}
```

---

### 3. Get Record by ID
**Endpoint**: `GET /records/:id`

**Access**: All authenticated users

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Record fetched successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "amount": 50.00,
    "type": "expense",
    "category": "Groceries",
    "date": "2024-01-15T10:30:00Z",
    "notes": "Weekly grocery shopping",
    "createdBy": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Jane Smith",
      "email": "jane@example.com"
    },
    "isDeleted": false,
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:00:00Z"
  },
  "timestamp": "2024-01-15T11:00:00Z"
}
```

---

### 4. Update Record
**Endpoint**: `PUT /records/:id`

**Access**: Analyst, Admin (owner only)

**Request Body**:
```json
{
  "amount": 75.00,
  "category": "Supermarket",
  "notes": "Updated grocery shopping note"
}
```

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Record updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "amount": 75.00,
    "type": "expense",
    "category": "Supermarket",
    "date": "2024-01-15T10:30:00Z",
    "notes": "Updated grocery shopping note",
    "createdBy": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Jane Smith",
      "email": "jane@example.com"
    },
    "isDeleted": false,
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:30:00Z"
  },
  "timestamp": "2024-01-15T11:30:00Z"
}
```

---

### 5. Delete Record
**Endpoint**: `DELETE /records/:id`

**Access**: Analyst, Admin (owner only)

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Record deleted successfully",
  "timestamp": "2024-01-15T11:45:00Z"
}
```

---

## 📊 Dashboard Analytics APIs

### 1. Get Statistics
**Endpoint**: `GET /records/dashboard/statistics?startDate=2024-01-01&endDate=2024-01-31`

**Access**: Analyst, Admin

**Query Parameters**:
- `startDate` (optional): Filter from this date
- `endDate` (optional): Filter until this date

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Statistics fetched successfully",
  "data": {
    "totalIncome": 5000.00,
    "totalExpense": 2500.00,
    "netBalance": 2500.00,
    "transactionCount": 15
  },
  "timestamp": "2024-01-15T12:00:00Z"
}
```

---

### 2. Get Category-Wise Totals
**Endpoint**: `GET /records/dashboard/category-totals`

**Access**: Analyst, Admin

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Category totals fetched successfully",
  "data": [
    {
      "_id": "Groceries",
      "total": 500.00,
      "count": 10,
      "type": "expense"
    },
    {
      "_id": "Salary",
      "total": 5000.00,
      "count": 1,
      "type": "income"
    },
    {
      "_id": "Utilities",
      "total": 200.00,
      "count": 2,
      "type": "expense"
    }
  ],
  "timestamp": "2024-01-15T12:00:00Z"
}
```

---

### 3. Get Monthly Trends
**Endpoint**: `GET /records/dashboard/monthly-trends?months=6`

**Access**: Analyst, Admin

**Query Parameters**:
- `months` (optional): Number of months to retrieve (default: 6)

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Monthly trends fetched successfully",
  "data": [
    {
      "_id": {
        "year": 2024,
        "month": 1,
        "type": "income"
      },
      "total": 5000.00,
      "count": 1
    },
    {
      "_id": {
        "year": 2024,
        "month": 1,
        "type": "expense"
      },
      "total": 2500.00,
      "count": 15
    }
  ],
  "timestamp": "2024-01-15T12:00:00Z"
}
```

---

### 4. Get Recent Transactions
**Endpoint**: `GET /records/dashboard/recent?limit=5`

**Access**: Analyst, Admin

**Query Parameters**:
- `limit` (optional): Number of recent transactions (default: 5)

**Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Recent transactions fetched successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "amount": 50.00,
      "type": "expense",
      "category": "Groceries",
      "date": "2024-01-15T10:30:00Z",
      "notes": "Weekly grocery shopping",
      "createdBy": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Jane Smith",
        "email": "jane@example.com"
      },
      "isDeleted": false,
      "createdAt": "2024-01-15T11:00:00Z",
      "updatedAt": "2024-01-15T11:00:00Z"
    }
  ],
  "timestamp": "2024-01-15T12:00:00Z"
}
```

---

## � Sample Data

### Loading Sample Data

The project includes a seed script that populates the database with sample users and financial records:

```bash
npm run seed
```

### What Gets Seeded

**Sample Users** (4 users with different roles):
1. **Admin User** - Full system access
   - Email: `admin@financedashboard.com`
   - Password: `AdminPassword123!`

2. **Analyst User** - Analytics and record management
   - Email: `analyst@financedashboard.com`
   - Password: `AnalystPassword123!`

3. **Viewer User** - Read-only access
   - Email: `viewer@financedashboard.com`
   - Password: `ViewerPassword123!`

4. **Bob Analyst** - Another analyst account
   - Email: `bob.analyst@financedashboard.com`
   - Password: `BobPassword123!`

**Sample Financial Records**:
- 50 transactions (mix of income and expenses)
- Distributed over the last 90 days
- 10 different expense/income categories
- Realistic amounts for testing filters and analytics

### Resetting Database

To clear all data and start fresh:

```bash
# Clear database (manual)
# Connect to MongoDB and run:
db.users.deleteMany({})
db.records.deleteMany({})

# Or run seed script again
npm run seed
```

---

## �🔐 Authentication & Authorization

### JWT Token Structure
The JWT token contains the following payload:
```json
{
  "id": "user_object_id",
  "email": "user@example.com",
  "role": "Analyst",
  "iat": 1234567890,
  "exp": 1234654290
}
```

### Authorization Flow
1. User logs in with email and password
2. Server returns user data and JWT token
3. Client stores token (localStorage, memory, etc.)
4. Client sends token in Authorization header for subsequent requests
5. Server validates token and checks user role for resource access

### Error Responses

**Unauthorized (No Token)**:
```json
{
  "success": false,
  "statusCode": 401,
  "message": "No token provided",
  "timestamp": "2024-01-15T12:00:00Z"
}
```

**Forbidden (Insufficient Permissions)**:
```json
{
  "success": false,
  "statusCode": 403,
  "message": "Access denied. Required role: Admin",
  "timestamp": "2024-01-15T12:00:00Z"
}
```

---

## 💾 Database Schema

### User Schema
```typescript
{
  _id: ObjectId,
  name: String (required, min 3 chars),
  email: String (required, unique, email format),
  password: String (required, min 6 chars, hashed),
  role: String (enum: Viewer, Analyst, Admin, default: Viewer),
  status: String (enum: active, inactive, default: active),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

**Indexes**:
- email (unique)
- status
- role

---

### Record Schema
```typescript
{
  _id: ObjectId,
  amount: Number (required, > 0),
  type: String (required, enum: income, expense),
  category: String (required, min 2 chars),
  date: Date (required, default: now),
  notes: String (max 500 chars),
  createdBy: ObjectId (ref: User, required),
  isDeleted: Boolean (default: false, soft delete),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

**Indexes**:
- createdBy
- date (descending)
- type
- category
- isDeleted
- createdBy + date (compound)

---

## ⚠️ Error Handling

### HTTP Status Codes
- **200 OK**: Successful GET, PUT request
- **201 Created**: Successful POST request
- **400 Bad Request**: Validation error or invalid input
- **401 Unauthorized**: Missing or invalid authentication token
- **403 Forbidden**: Insufficient permissions for resource
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

### Error Response Format
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation error message",
  "timestamp": "2024-01-15T12:00:00Z"
}
```

### Common Errors

| Error | Status | Message |
|-------|--------|---------|
| Invalid email format | 400 | "Invalid email format" |
| Email already registered | 400 | "Email already registered" |
| Invalid credentials | 401 | "Invalid email or password" |
| Account inactive | 401 | "User account is inactive" |
| No token provided | 401 | "No token provided" |
| Invalid token | 401 | "Invalid token" |
| Insufficient permissions | 403 | "Access denied. Required role: Admin" |
| User not found | 404 | "User not found" |
| Record not found | 404 | "Record not found" |

---

## 📝 Examples

### Complete Login & Record Creation Flow

**1. Login**
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jane@example.com",
    "password": "securepassword123"
  }'
```

Response:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "role": "Analyst",
      "status": "active"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**2. Create Record (using token)**
```bash
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -d '{
    "amount": 50.00,
    "type": "expense",
    "category": "Groceries",
    "notes": "Weekly shopping"
  }'
```

**3. Get Statistics**
```bash
curl -X GET "http://localhost:3000/api/records/dashboard/statistics?startDate=2024-01-01&endDate=2024-01-31" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## 🧪 Testing with Postman/Insomnia

1. Import the API endpoints into your API client
2. Set up environment variables:
   - `baseUrl`: http://localhost:3000/api
   - `token`: (Will be set after login)
3. Login first to get the token
4. Use Authorization header: `Bearer {{token}}`
5. Test protected endpoints

---

## 🔗 Additional Notes

### Database Optimization
- Indexes are set up for common query patterns
- Soft delete prevents data loss
- Aggregation queries are optimized for analytics

### Security Best Practices
- Passwords are hashed with bcryptjs (10 salt rounds)
- JWT tokens have configurable expiration
- Role-based access control is enforced at middleware level
- Input validation prevents injection attacks
- CORS is configured for frontend integration

### Scalability
- Service layer separates business logic from HTTP handlers
- Modular architecture allows easy feature additions
- Database indexes support large datasets
- Pagination prevents loading excessive data

---

## � Deployment

### Production Checklist

Before deploying to production, ensure:

- [ ] Environment variables configured securely
- [ ] JWT_SECRET is strong and unique
- [ ] MongoDB credentials changed from defaults
- [ ] HTTPS enabled on server
- [ ] CORS configured for specific origins (not *)
- [ ] Rate limiting enabled
- [ ] Error logging configured
- [ ] Database backups setup
- [ ] Health check endpoint tested

### Environment Configuration

Create `.env.production` with production values:

```env
# Server
PORT=3000
NODE_ENV=production

# Database (Use MongoDB Atlas or secure managed service)
MONGODB_URI=mongodb+srv://produser:strongpassword@cluster.mongodb.net/finance_dashboard?retryWrites=true

# JWT (Use a strong, random secret)
JWT_SECRET=your_very_long_and_secure_random_secret_key_change_this
JWT_EXPIRY=7d

# CORS (Restrict to your frontend domain)
CORS_ORIGIN=https://yourdomain.com

# Logging
LOG_LEVEL=error
NODE_ENV=production
```

### Deployment on Popular Platforms

#### Heroku
```bash
# 1. Install Heroku CLI
# 2. Login
heroku login

# 3. Create app
heroku create your-app-name

# 4. Add MongoDB Atlas addon
heroku addons:create mongolab:sandbox

# 5. Set environment variables
heroku config:set JWT_SECRET="your_secret"
heroku config:set NODE_ENV="production"

# 6. Deploy
git push heroku main

# 7. Check logs
heroku logs -t
```

#### AWS (EC2 + RDS/MongoDB Atlas)

```bash
# 1. SSH into EC2 instance
ssh -i your-key.pem ec2-user@your-instance.amazonaws.com

# 2. Install Node.js and npm
curl https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18

# 3. Clone repository
git clone your-repo-url
cd finance-dashboard-backend

# 4. Install dependencies
npm install --production

# 5. Build TypeScript
npm run build

# 6. Set environment variables
export MONGODB_URI="mongodb+srv://..."
export JWT_SECRET="your_secret"
export NODE_ENV="production"

# 7. Start with PM2 (process manager)
npm install -g pm2
pm2 start dist/index.js --name "finance-dashboard"
pm2 startup
pm2 save
```

#### Docker Deployment

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
# Build image
docker build -t finance-dashboard:1.0 .

# Run container
docker run -d \
  -p 3000:3000 \
  -e MONGODB_URI="mongodb://mongo:27017/finance_dashboard" \
  -e JWT_SECRET="your_secret" \
  --name dashboard-api \
  finance-dashboard:1.0
```

#### Render/Railway/DigitalOcean

All three platforms support direct GitHub integration:

1. Connect your GitHub repository
2. Set environment variables in platform dashboard
3. Deploy automatically from git push
4. Monitor deployment logs

### Production Monitoring

#### Health Check Endpoint
```bash
curl https://your-domain.com/health
```

#### Database Connection Status
```bash
# Check MongoDB connection logs
# Implement database health check endpoint
```

#### Log Monitoring
```bash
# View application logs
# Set up centralized logging (e.g., Loggly, DataDog)
```

### API Documentation in Production

The Swagger UI is automatically available at:
```
https://your-domain.com/api-docs
```

To disable Swagger in production (optional):
```typescript
// In app.ts
if (process.env.NODE_ENV !== 'production') {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}
```

### SSL/HTTPS Configuration

```typescript
// If using a reverse proxy (nginx, Cloudflare)
app.use(helmet.hsts({ maxAge: 31536000 })); // HSTS header

// If using Node.js native HTTPS
import https from 'https';
import fs from 'fs';

const options = {
  key: fs.readFileSync('path/to/private.key'),
  cert: fs.readFileSync('path/to/certificate.crt')
};

https.createServer(options, app).listen(443, () => {
  console.log('Server running on HTTPS port 443');
});
```

### Database Backup Strategy

For MongoDB Atlas:
1. Enable automated backups (supported in M10+ clusters)
2. Configure backup snapshots every 6 hours
3. Store backups in multiple regions

For self-hosted MongoDB:
```bash
# Daily backup script
mongodump --uri "mongodb://username:password@localhost:27017" --out ./backups/$(date +%Y%m%d)

# Upload to cloud storage
gsutil -m cp -r ./backups gs://your-backup-bucket/
```

### Scaling Considerations

- **Horizontal Scaling**: Deploy multiple instances behind load balancer
- **Database**: Use MongoDB Atlas auto-scaling or connection pooling
- **Caching**: Implement Redis for frequently accessed data
- **CDN**: Use CDN for static assets (not applicable for API)
- **Rate Limiting**: Implement at API gateway or middleware level

---

## �📞 Support

For issues or questions, please refer to the project documentation or the inline code comments for detailed explanations of each module.

---

**Version**: 1.0.0  
**Last Updated**: January 2024  
**License**: MIT
