# Swagger API Documentation Guide

## Overview

The Finance Dashboard Backend includes comprehensive **OpenAPI 3.0 specification** documentation with interactive **Swagger UI** for testing all endpoints directly from your browser.

## Accessing Swagger Documentation

### Live Interactive UI
Once the server is running, access the interactive Swagger documentation at:

```
http://localhost:3000/api-docs
```

### Features
✅ **Interactive Testing** - Test all API endpoints directly in the browser  
✅ **Request Schemas** - See required and optional parameters  
✅ **Response Examples** - View sample responses for each endpoint  
✅ **Authentication** - Built-in JWT token management  
✅ **Export** - Generate client libraries and curl commands  

## Authentication in Swagger UI

### Step 1: Obtain Authentication Token

1. Navigate to the **"Authentication"** section in Swagger UI
2. Click on `POST /api/users/login`
3. Click **"Try it out"**
4. Enter test credentials:
   ```json
   {
     "email": "admin@financedashboard.com",
     "password": "AdminPassword123!"
   }
   ```
5. Click **"Execute"**
6. Copy the `token` from the response

### Step 2: Authorize Swagger UI

1. Click the green **"Authorize"** button at the top of the page
2. In the "Value" field, paste your token (without "Bearer " prefix)
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
3. Click **"Authorize"**
4. Click **"Close"**

Now you can test all protected endpoints!

## API Endpoint Categories

### 1. Authentication
**Endpoint**: `POST /api/users/login`

- **Description**: User login with email and password
- **Access**: Public (no token required)
- **Input**: Email and password
- **Output**: User object and JWT token

### 2. User Management
**Endpoints**:
- `GET /api/users` - Get all users (Admin)
- `POST /api/users` - Create new user (Admin)
- `GET /api/users/{id}` - Get user details
- `PUT /api/users/{id}` - Update user (Admin)
- `PATCH /api/users/{id}/status` - Change user status (Admin)
- `DELETE /api/users/{id}` - Delete user (Admin)

**Access**: Requires authentication (some Admin-only)

### 3. Financial Records
**Endpoints**:
- `GET /api/records` - Get all records with filters
- `POST /api/records` - Create new record (Analyst+)
- `GET /api/records/{id}` - Get record details
- `PUT /api/records/{id}` - Update record (Analyst+)
- `DELETE /api/records/{id}` - Delete record (Analyst+)

**Filters**: type, category, date range, amount range, pagination

### 4. Dashboard Analytics
**Endpoints**:
- `GET /api/records/dashboard/statistics` - Financial summary (Analyst+)
- `GET /api/records/dashboard/category-totals` - Category breakdown (Analyst+)
- `GET /api/records/dashboard/monthly-trends` - Monthly trends (Analyst+)
- `GET /api/records/dashboard/recent` - Recent transactions (Analyst+)

## Testing Workflow

### Example: Complete User & Record Flow

#### 1. Login
```
POST /api/users/login
Body: {
  "email": "analyst@financedashboard.com",
  "password": "AnalystPassword123!"
}
```

Expected Response:
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "John Analyst",
      "email": "analyst@financedashboard.com",
      "role": "Analyst",
      "status": "active"
    }
  }
}
```

#### 2. Create Financial Record
```
POST /api/records
Headers: Authorization: Bearer {token}
Body: {
  "amount": 1500.50,
  "type": "Expense",
  "category": "Travel",
  "date": "2024-01-15",
  "notes": "Business flight to NYC"
}
```

#### 3. Get Dashboard Statistics
```
GET /api/records/dashboard/statistics
Headers: Authorization: Bearer {token}
```

## Request/Response Examples

### Create User Request
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "SecurePassword123!",
  "role": "Analyst",
  "status": "active"
}
```

### Create User Response (201)
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "role": "Analyst",
    "status": "active",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

### Create Record Request
```json
{
  "amount": 2500.00,
  "type": "Income",
  "category": "Salary",
  "date": "2024-01-15",
  "notes": "Monthly salary"
}
```

### Get All Records Response (with filters)
```
GET /api/records?type=Expense&category=Travel&startDate=2024-01-01&endDate=2024-01-31&limit=10&page=1
```

Response:
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "amount": 1500.50,
      "type": "Expense",
      "category": "Travel",
      "date": "2024-01-15T00:00:00Z",
      "notes": "Business flight",
      "createdBy": "507f1f77bcf86cd799439012",
      "isDeleted": false,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Dashboard Statistics Response
```
GET /api/records/dashboard/statistics
```

Response:
```json
{
  "success": true,
  "data": {
    "totalIncome": 50000.00,
    "totalExpense": 35000.00,
    "totalRecords": 45,
    "incomeRecords": 20,
    "expenseRecords": 25,
    "netBalance": 15000.00
  }
}
```

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": {
    "message": "Email and password are required",
    "statusCode": 400,
    "code": "VALIDATION_ERROR"
  }
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": {
    "message": "Invalid credentials",
    "statusCode": 401,
    "code": "AUTHENTICATION_ERROR"
  }
}
```

### 403 Forbidden
```json
{
  "success": false,
  "error": {
    "message": "Access denied. Required role: Admin",
    "statusCode": 403,
    "code": "AUTHORIZATION_ERROR"
  }
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": {
    "message": "User not found",
    "statusCode": 404,
    "code": "NOT_FOUND"
  }
}
```

## Query Parameters Reference

### Records - Filtering & Pagination
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `type` | string | Income or Expense | `type=Expense` |
| `category` | string | Transaction category | `category=Travel` |
| `startDate` | date | From date (YYYY-MM-DD) | `startDate=2024-01-01` |
| `endDate` | date | Until date (YYYY-MM-DD) | `endDate=2024-01-31` |
| `minAmount` | number | Minimum amount | `minAmount=100` |
| `maxAmount` | number | Maximum amount | `maxAmount=5000` |
| `limit` | integer | Records per page | `limit=20` |
| `page` | integer | Page number | `page=1` |

### Dashboard Analytics - Date Range
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `startDate` | date | From date | `startDate=2024-01-01` |
| `endDate` | date | Until date | `endDate=2024-01-31` |
| `limit` | integer | Max results | `limit=10` |

## Common Use Cases

### Use Case 1: Create Multiple Users
1. Login as Admin
2. For each user, call `POST /api/users` with user details
3. Each user gets a unique email and assigned role

### Use Case 2: Generate Monthly Report
1. Get dashboard statistics with date range
2. Get category totals for breakdown
3. Get monthly trends for visualization
4. Combine data for comprehensive report

### Use Case 3: Track Expense by Category
1. Get category-wise totals endpoint
2. Filter by date range if needed
3. Display as pie chart or bar graph

### Use Case 4: Check Recent Activity
1. Call `GET /api/records/dashboard/recent` with limit parameter
2. Shows latest transactions across all users (Admin) or current user

## Role-Based Access Examples

### Admin Can:
✓ Access all user management endpoints  
✓ Create/update/delete any financial record  
✓ View all dashboard analytics  
✓ Manage user roles and status  

**Test with**: `admin@financedashboard.com` / `AdminPassword123!`

### Analyst Can:
✓ Create, update, delete own records  
✓ View all dashboard analytics  
✓ Cannot manage users  

**Test with**: `analyst@financedashboard.com` / `AnalystPassword123!`

### Viewer Can:
✓ View all records (read-only)  
✓ Cannot create/update/delete records  
✓ Cannot access analytics  

**Test with**: `viewer@financedashboard.com` / `ViewerPassword123!`

## Tips & Tricks

### 1. Copy as cURL
In Swagger UI, each endpoint has a "Copy curl" option to run in terminal

### 2. Download OpenAPI Spec
Click "Swagger UI" menu → Download JSON/YAML for integration with other tools

### 3. Test with Different Roles
Use different test accounts to verify role-based access control

### 4. Monitor Headers
Check response headers for metadata (timestamps, content-type, etc.)

### 5. Debug Validation Errors
Review the error response to understand what fields failed validation

## Troubleshooting

### "No token provided" error
- Make sure you've authorized in Swagger UI
- Check that token hasn't expired (default: 7 days)
- Re-login to get fresh token

### "Access denied. Required role: Admin"
- Verify you're using an Admin account
- Check user role in the database
- Ensure token hasn't expired

### "Record not found" (404)
- Verify the ID is correct
- Check if the record was soft-deleted
- Ensure you have access to view that record

### CORS errors
- Backend CORS is configured for localhost:3000
- For production, update CORS_ORIGIN in .env
- Ensure frontend origin matches configuration

## Integration with Frontend

### 1. Extract Endpoints
From Swagger UI, copy all endpoint details for frontend team

### 2. Generate SDK
Use OpenAPI generators to create typed client libraries:
```bash
# Node.js/TypeScript
openapi-generator-cli generate -i http://localhost:3000/swagger.json -g typescript-axios -o ./generated-client
```

### 3. Document Flows
Use Swagger documentation to create user flow diagrams

### 4. Automate Testing
Use Swagger definitions for API testing automation

## Additional Resources

- **OpenAPI 3.0 Specification**: https://swagger.io/specification/
- **Swagger UI Documentation**: https://swagger.io/tools/swagger-ui/
- **Express.js CORS**: https://expressjs.com/en/resources/middleware/cors.html
- **JWT Authentication**: https://jwt.io/introduction

---

**Last Updated**: January 2024  
**API Version**: 1.0.0  
**Swagger Version**: 2.0.0
