# Quick Reference Guide

Fast lookup for common tasks and endpoints.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up MongoDB
# - Local: mongod
# - Cloud: Update MONGODB_URI in .env

# 3. Configure environment
cp .env.example .env
# Edit .env with your settings

# 4. Start development server
npm run dev

# 5. Server running at http://localhost:3000
```

---

## 📌 Important Endpoints Summary

| Method | Endpoint | Auth Required | Role | Purpose |
|--------|----------|---------------|------|---------|
| POST | `/api/users/login` | No | - | User login |
| GET | `/api/users` | Yes | Admin | Get all users |
| POST | `/api/users` | Yes | Admin | Create user |
| GET | `/api/users/:id` | Yes | Any | Get user |
| PUT | `/api/users/:id` | Yes | Admin | Update user |
| PATCH | `/api/users/:id/status` | Yes | Admin | Change status |
| DELETE | `/api/users/:id` | Yes | Admin | Delete user |
| POST | `/api/records` | Yes | Analyst+ | Create record |
| GET | `/api/records` | Yes | Any | Get records |
| GET | `/api/records/:id` | Yes | Any | Get record |
| PUT | `/api/records/:id` | Yes | Analyst+ | Update record |
| DELETE | `/api/records/:id` | Yes | Analyst+ | Delete record |
| GET | `/api/records/dashboard/statistics` | Yes | Analyst+ | Stats |
| GET | `/api/records/dashboard/category-totals` | Yes | Analyst+ | Categories |
| GET | `/api/records/dashboard/monthly-trends` | Yes | Analyst+ | Trends |
| GET | `/api/records/dashboard/recent` | Yes | Analyst+ | Recent |

---

## 🔑 Common Requests

### Login
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password"}'
```

### Save token for reuse
```bash
export TOKEN="token_from_login_response"
```

### Create Record
```bash
curl -X POST http://localhost:3000/api/records \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 50.00,
    "type": "expense",
    "category": "Groceries"
  }'
```

### Get Statistics
```bash
curl http://localhost:3000/api/records/dashboard/statistics \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🔐 Authentication Header

All protected endpoints require:
```
Authorization: Bearer <your_jwt_token>
```

Extract token from login response → Use in subsequent requests

---

## 📝 Input Validation Rules

### User Creation
```
- name: 3-100 characters, required
- email: valid email format, unique, required
- password: 6-50 characters, required
- role: Viewer | Analyst | Admin (optional, default: Viewer)
- status: active | inactive (optional, default: active)
```

### Record Creation
```
- amount: number > 0, required
- type: income | expense, required
- category: 2-50 characters, required
- date: ISO 8601 format (optional, default: now)
- notes: 0-500 characters (optional)
```

---

## 🚨 Common Error Codes

| Code | Meaning | Common Cause |
|------|---------|-----------|
| 200 | OK | Request successful |
| 201 | Created | Resource created |
| 400 | Bad Request | Validation failed |
| 401 | Unauthorized | No/invalid token |
| 403 | Forbidden | Insufficient role |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Unexpected error |

---

## 🛠️ Development Commands

```bash
# Start with hot reload
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Run tests (when configured)
npm test

# Lint code
npm run lint
```

---

## 📁 Key Files Locations

| What | Where | Purpose |
|------|-------|---------|
| Environment Variables | `.env` | Configuration |
| User Schema | `src/models/User.ts` | User database structure |
| Record Schema | `src/models/Record.ts` | Record database structure |
| User Routes | `src/routes/userRoutes.ts` | User endpoints |
| Record Routes | `src/routes/recordRoutes.ts` | Record endpoints |
| User Service | `src/services/userService.ts` | User business logic |
| Record Service | `src/services/recordService.ts` | Record business logic |
| Auth Middleware | `src/middlewares/auth.ts` | JWT & RBAC |
| Error Handler | `src/middlewares/errorHandler.ts` | Error responses |

---

## 🔄 JWT Token Usage

```bash
# 1. Login to get token
curl -X POST http://localhost:3000/api/users/login \
  -d '{"email": "user@example.com", "password": "pass"}'

# Response includes "token"

# 2. Use token in requests
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiI..."

# 3. Token expires after 7 days (JWT_EXPIRY in .env)
```

---

## 📊 Role Permissions Matrix

| Feature | Viewer | Analyst | Admin |
|---------|--------|---------|-------|
| View own records | ✓ | ✓ | ✓ |
| Create records | ✗ | ✓ | ✓ |
| Update records | ✗ | ✓ | ✓ |
| Delete records | ✗ | ✓ | ✓ |
| View analytics | ✗ | ✓ | ✓ |
| Manage users | ✗ | ✗ | ✓ |
| View all records | ✗ | ✗ | ✓ |

---

## 🗄️ Database Collections

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  password: String (hashed),
  role: "Viewer" | "Analyst" | "Admin",
  status: "active" | "inactive",
  createdAt: Date,
  updatedAt: Date
}
```

### Records Collection
```javascript
{
  _id: ObjectId,
  amount: Number,
  type: "income" | "expense",
  category: String,
  date: Date,
  notes: String,
  createdBy: ObjectId (ref to User),
  isDeleted: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔍 Query Examples

### Get records with filters
```bash
# By date range
?startDate=2024-01-01&endDate=2024-01-31

# By type
?type=expense

# By category
?category=Groceries

# Pagination
?page=2&limit=20

# Combined
?type=expense&category=Food&page=1&limit=10
```

### Get statistics
```bash
# All time
/api/records/dashboard/statistics

# Date range
?startDate=2024-01-01&endDate=2024-01-31

# Monthly trends (last 6 months)
/api/records/dashboard/monthly-trends?months=6

# Recent (last 5 transactions)
/api/records/dashboard/recent?limit=5
```

---

## 🆘 Troubleshooting Quick Fixes

| Problem | Solution |
|---------|----------|
| Can't connect to MongoDB | Verify MongoDB is running, check MONGODB_URI in .env |
| Port 3000 in use | Change PORT in .env or kill process using that port |
| Module not found | Run `npm install` again |
| Token expired | Login again to get new token |
| Access denied (403) | Check user role, ensure user has required permissions |
| Validation error (400) | Check request body format matches requirements |

---

## 📚 Documentation Files

```
├── README.md          - Complete API documentation
├── SETUP.md           - Installation & setup guide
├── ARCHITECTURE.md    - Design patterns & architecture
├── API_EXAMPLES.md    - cURL examples for all endpoints
└── This file          - Quick reference
```

---

## 🔗 Useful Links

- **MongoDB**: https://docs.mongodb.com/
- **Express**: https://expressjs.com/
- **TypeScript**: https://www.typescriptlang.org/
- **JWT**: https://jwt.io/
- **Mongoose**: https://mongoosejs.com/

---

## 💡 Tips & Tricks

1. **Save token to environment variable**
   ```bash
   TOKEN=$(curl -s http://localhost:3000/api/users/login \
     -d '{"email":"user@example.com","password":"pass"}' | jq -r '.data.token')
   ```

2. **Use Postman environment variables**
   - Login first, set `{{token}}` in tests tab
   - Use `{{token}}` in all subsequent requests

3. **Database backups**
   ```bash
   mongodump --db finance_dashboard
   mongorestore --db finance_dashboard ./dump/finance_dashboard
   ```

4. **Clear all test data**
   ```bash
   mongosh
   use finance_dashboard
   db.users.deleteMany({})
   db.records.deleteMany({})
   ```

5. **Check MongoDB indexes**
   ```bash
   mongosh
   use finance_dashboard
   db.users.getIndexes()
   db.records.getIndexes()
   ```

---

## 🎯 Final Checklist Before Going Live

- [ ] Change `JWT_SECRET` in `.env`
- [ ] Update `NODE_ENV=production`
- [ ] Configure MongoDB with authentication
- [ ] Set up HTTPS
- [ ] Enable CORS for your domain
- [ ] Configure rate limiting values
- [ ] Set up logging/monitoring
- [ ] Test all endpoints
- [ ] Create admin user
- [ ] Backup database
- [ ] Document any custom configurations

---

**Version**: 1.0.0  
**Last Updated**: January 2024  
**Status**: Production Ready ✅
