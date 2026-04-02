# API Examples - Finance Dashboard

This file contains cURL examples for all API endpoints.

## Base URL
```
http://localhost:3000/api
```

## Variable Placeholders
- `{{TOKEN}}` - JWT token from login response
- `{{USER_ID}}` - User ID from user response
- `{{RECORD_ID}}` - Record ID from record response

---

## 🔓 AUTHENTICATION ENDPOINTS

### 1. Login
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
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
      "_id": "507f1f77bcf86cd799439011",
      "name": "Admin User",
      "email": "admin@example.com",
      "role": "Admin",
      "status": "active"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

## 👥 USER MANAGEMENT ENDPOINTS (Admin only)

### 2. Create User (Admin)
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {{TOKEN}}" \
  -d '{
    "name": "John Analyst",
    "email": "analyst@example.com",
    "password": "analyst123",
    "role": "Analyst",
    "status": "active"
  }'
```

### 3. Get All Users (Admin)
```bash
curl -X GET "http://localhost:3000/api/users?page=1&limit=10&role=Analyst&status=active" \
  -H "Authorization: Bearer {{TOKEN}}"
```

With filters:
```bash
curl -X GET "http://localhost:3000/api/users?page=1&limit=5&status=active" \
  -H "Authorization: Bearer {{TOKEN}}"
```

### 4. Get User by ID
```bash
curl -X GET http://localhost:3000/api/users/{{USER_ID}} \
  -H "Authorization: Bearer {{TOKEN}}"
```

### 5. Update User (Admin)
```bash
curl -X PUT http://localhost:3000/api/users/{{USER_ID}} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {{TOKEN}}" \
  -d '{
    "name": "John Updated",
    "email": "john.updated@example.com",
    "role": "Admin"
  }'
```

### 6. Change User Status (Admin)
```bash
curl -X PATCH http://localhost:3000/api/users/{{USER_ID}}/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {{TOKEN}}" \
  -d '{
    "status": "inactive"
  }'
```

### 7. Delete User (Admin)
```bash
curl -X DELETE http://localhost:3000/api/users/{{USER_ID}} \
  -H "Authorization: Bearer {{TOKEN}}"
```

---

## 💰 FINANCIAL RECORDS ENDPOINTS

### 8. Create Record (Analyst, Admin)
```bash
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {{TOKEN}}" \
  -d '{
    "amount": 75.50,
    "type": "expense",
    "category": "Groceries",
    "date": "2024-01-15T10:30:00Z",
    "notes": "Weekly grocery shopping at supermarket"
  }'
```

### 9. Get All Records
```bash
curl -X GET "http://localhost:3000/api/records?page=1&limit=10" \
  -H "Authorization: Bearer {{TOKEN}}"
```

With filters:
```bash
curl -X GET "http://localhost:3000/api/records?page=1&limit=10&type=expense&category=Food&startDate=2024-01-01&endDate=2024-01-31" \
  -H "Authorization: Bearer {{TOKEN}}"
```

### 10. Get Record by ID
```bash
curl -X GET http://localhost:3000/api/records/{{RECORD_ID}} \
  -H "Authorization: Bearer {{TOKEN}}"
```

### 11. Update Record (Analyst, Admin - owner only)
```bash
curl -X PUT http://localhost:3000/api/records/{{RECORD_ID}} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {{TOKEN}}" \
  -d '{
    "amount": 85.75,
    "category": "Supermarket",
    "notes": "Updated: grocery shopping"
  }'
```

### 12. Delete Record (Analyst, Admin - owner only)
```bash
curl -X DELETE http://localhost:3000/api/records/{{RECORD_ID}} \
  -H "Authorization: Bearer {{TOKEN}}"
```

---

## 📊 DASHBOARD ANALYTICS ENDPOINTS (Analyst, Admin)

### 13. Get Statistics
```bash
curl -X GET "http://localhost:3000/api/records/dashboard/statistics" \
  -H "Authorization: Bearer {{TOKEN}}"
```

With date filters:
```bash
curl -X GET "http://localhost:3000/api/records/dashboard/statistics?startDate=2024-01-01&endDate=2024-01-31" \
  -H "Authorization: Bearer {{TOKEN}}"
```

Response:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Statistics fetched successfully",
  "data": {
    "totalIncome": 5000.00,
    "totalExpense": 2500.00,
    "netBalance": 2500.00,
    "transactionCount": 25
  },
  "timestamp": "2024-01-15T12:00:00Z"
}
```

### 14. Get Category-Wise Totals
```bash
curl -X GET http://localhost:3000/api/records/dashboard/category-totals \
  -H "Authorization: Bearer {{TOKEN}}"
```

Response:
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

### 15. Get Monthly Trends
```bash
curl -X GET "http://localhost:3000/api/records/dashboard/monthly-trends?months=6" \
  -H "Authorization: Bearer {{TOKEN}}"
```

Response:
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

### 16. Get Recent Transactions
```bash
curl -X GET "http://localhost:3000/api/records/dashboard/recent?limit=5" \
  -H "Authorization: Bearer {{TOKEN}}"
```

Response:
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

## ℹ️ HEALTH CHECK

### 17. Health Status
```bash
curl http://localhost:3000/health
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T12:00:00Z",
  "uptime": 3600.123
}
```

---

## 🧪 TESTING IN POSTMAN

1. Create a new Postman collection
2. Add an environment with variables:
   - `base_url`: http://localhost:3000/api
   - `token`: (empty initially)
3. First, login to get the token
4. In Postman Tests tab, add:
   ```javascript
   var jsonData = pm.response.json();
   pm.environment.set("token", jsonData.data.token);
   ```
5. Use {{token}} in Authorization header for subsequent requests

---

## 🧪 ERROR RESPONSES

### 400 Bad Request - Invalid Input
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Invalid email format",
  "timestamp": "2024-01-15T12:00:00Z"
}
```

### 401 Unauthorized - No/Invalid Token
```json
{
  "success": false,
  "statusCode": 401,
  "message": "No token provided",
  "timestamp": "2024-01-15T12:00:00Z"
}
```

### 403 Forbidden - Insufficient Permissions
```json
{
  "success": false,
  "statusCode": 403,
  "message": "Access denied. Required role: Admin",
  "timestamp": "2024-01-15T12:00:00Z"
}
```

### 404 Not Found
```json
{
  "success": false,
  "statusCode": 404,
  "message": "User not found",
  "timestamp": "2024-01-15T12:00:00Z"
}
```

---

## 💡 TIPS

1. Always copy the token from login response and use it in subsequent requests
2. Use `?startDate=` and `?endDate=` for filtering by date range
3. Pagination defaults to page=1, limit=10
4. Dates should be in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ)
5. All amounts should be positive numbers (e.g., 75.50)
6. Category names are case-sensitive
