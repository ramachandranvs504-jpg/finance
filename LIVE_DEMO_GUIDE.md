# 🎯 Finance Dashboard - Live Demo Guide

## 🌐 Live Demo URL

**API Base URL**: `https://finance-dashboard-backend-production.railway.app`

**Swagger UI**: [`https://finance-dashboard-backend-production.railway.app/api-docs`](https://finance-dashboard-backend-production.railway.app/api-docs)

---

## 🔐 Test Credentials

Use these accounts to test the live API:

### Admin Account (Full Access)
```
Email: admin@financedashboard.com
Password: AdminPassword123!
```
- Can manage users
- Can create/edit/delete records
- Can view all analytics
- Can access dashboard

### Analyst Account (Analytics + Records)
```
Email: analyst@financedashboard.com
Password: AnalystPassword123!
```
- Can create/edit/delete own records
- Can view analytics
- Cannot manage users

### Viewer Account (Read-Only)
```
Email: viewer@financedashboard.com
Password: ViewerPassword123!
```
- Can view all records
- Cannot create/edit records
- Cannot view analytics

---

## 📚 Quick API Testing

### Step 1: Open Swagger UI
Visit: https://finance-dashboard-backend-production.railway.app/api-docs

### Step 2: Login
1. Scroll to **"Authentication"** section
2. Click on **`POST /api/users/login`**
3. Click **"Try it out"**
4. Enter credentials:
   ```json
   {
     "email": "admin@financedashboard.com",
     "password": "AdminPassword123!"
   }
   ```
5. Click **"Execute"**
6. Copy the `token` from response

### Step 3: Authorize
1. Click the green **"Authorize"** button at the top
2. Paste your token in the "Value" field
3. Click **"Authorize"** → **"Close"**

### Step 4: Test Endpoints
Now test any protected endpoint:
- `GET /api/users` - Get all users (Admin)
- `GET /api/records` - Get financial records
- `GET /api/records/dashboard/statistics` - Get financial stats
- `POST /api/records` - Create new record (Analyst+)

---

## 🎬 Demo Workflow

### Demo 1: Authentication & User Roles

1. **Login as Admin**
   - Endpoint: `POST /api/users/login`
   - See full user object returned with token

2. **Create New User** (Admin only)
   - Endpoint: `POST /api/users`
   - Create test user with different role
   - Show role-based access control

3. **Try as Viewer**
   - Logout and login as viewer
   - Attempt to create record → Shown "Forbidden" error
   - Demonstrates RBAC

### Demo 2: Financial Record Management

1. **Get Sample Records**
   - Endpoint: `GET /api/records`
   - Show filtered results by category, date range, amount
   - Demonstrate pagination

2. **Create New Record** (Analyst+)
   - Endpoint: `POST /api/records`
   - Create expense transaction
   - Show validation and timestamps

3. **Update Record** (Analyst+)
   - Endpoint: `PUT /api/records/{id}`
   - Modify amount and category
   - Show audit trail with timestamps

### Demo 3: Dashboard Analytics

1. **Get Statistics**
   - Endpoint: `GET /api/records/dashboard/statistics`
   - Show:
     - Total Income
     - Total Expense
     - Net Balance
     - Transaction Count

2. **Category Breakdown**
   - Endpoint: `GET /api/records/dashboard/category-totals`
   - Show category-wise totals
   - Good for visualization in frontend

3. **Monthly Trends**
   - Endpoint: `GET /api/records/dashboard/monthly-trends`
   - Show month-by-month analysis
   - Useful for forecasting

4. **Recent Transactions**
   - Endpoint: `GET /api/records/dashboard/recent`
   - Show latest 10 transactions
   - Good for home page widget

---

## 🧪 cURL Examples (For Terminal)

### Login
```bash
curl -X POST "https://finance-dashboard-backend-production.railway.app/api/users/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@financedashboard.com",
    "password": "AdminPassword123!"
  }'
```

### Get All Records (Add Bearer token)
```bash
curl -X GET "https://finance-dashboard-backend-production.railway.app/api/records" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create Financial Record
```bash
curl -X POST "https://finance-dashboard-backend-production.railway.app/api/records" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 1500.50,
    "type": "Expense",
    "category": "Travel",
    "date": "2024-01-15",
    "notes": "Business flight to NYC"
  }'
```

### Get Dashboard Statistics
```bash
curl -X GET "https://finance-dashboard-backend-production.railway.app/api/records/dashboard/statistics?startDate=2024-01-01&endDate=2024-01-31" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📊 API Endpoints Available

### Authentication (1 endpoint)
- `POST /api/users/login` - User login

### User Management (6 endpoints)
- `GET /api/users` - Get all users (Admin)
- `POST /api/users` - Create user (Admin)
- `GET /api/users/{id}` - Get user details
- `PUT /api/users/{id}` - Update user (Admin)
- `PATCH /api/users/{id}/status` - Change status (Admin)
- `DELETE /api/users/{id}` - Delete user (Admin)

### Financial Records (5 endpoints)
- `GET /api/records` - Get all records (with filters)
- `POST /api/records` - Create record (Analyst+)
- `GET /api/records/{id}` - Get record details
- `PUT /api/records/{id}` - Update record (Analyst+)
- `DELETE /api/records/{id}` - Delete record (Analyst+)

### Dashboard Analytics (4 endpoints)
- `GET /api/records/dashboard/statistics` - Financial summary
- `GET /api/records/dashboard/category-totals` - By-category breakdown
- `GET /api/records/dashboard/monthly-trends` - Monthly analysis
- `GET /api/records/dashboard/recent` - Recent transactions

### System (2 endpoints)
- `GET /health` - Health check
- `GET /api` - API index

**Total**: 18 endpoints fully documented

---

## 🔍 Testing Features

### Query Parameters (Filters)
```bash
# Filter records
/api/records?type=Expense&category=Travel&limit=10&page=1

# Date range filter
/api/records?startDate=2024-01-01&endDate=2024-01-31

# Amount range
/api/records?minAmount=100&maxAmount=5000
```

### Role-Based Access
| Feature | Viewer | Analyst | Admin |
|---------|--------|---------|-------|
| View records | ✓ | ✓ | ✓ |
| Create records | ✗ | ✓ | ✓ |
| View analytics | ✗ | ✓ | ✓ |
| Manage users | ✗ | ✗ | ✓ |

---

## 💡 Live Demo Performance

The live API is hosted on Railway with:
- ✅ MongoDB Atlas cloud database
- ✅ Automatic HTTPS/SSL
- ✅ Global CDN (if upgraded)
- ✅ Auto-scaling on demand
- ✅ Health monitoring

**Expected Response Times**:
- Health check: < 50ms
- Simple queries: < 200ms
- Complex analytics: < 500ms

---

## 🎓 Share Demo Link

**Share with anyone**:
```
https://finance-dashboard-backend-production.railway.app/api-docs
```

They can:
- View all API documentation
- Test endpoints interactively
- See request/response examples
- Copy commands for their own testing

---

## ⚙️ Environment Production Ready

### Configuration
✅ Dynamic port assignment  
✅ MongoDB Atlas configured  
✅ JWT authentication  
✅ CORS enabled  
✅ Security headers (Helmet)  
✅ Error handling  
✅ Health checks  

### Data
✅ Sample data available after seeding  
✅ Real MongoDB database  
✅ Persistent storage  

---

## 🔄 Updating Live Demo

To push new changes to live:

```bash
# Make changes locally
git add .
git commit -m "Your message"

# Push to GitHub
git push origin main

# Railway auto-deploys from GitHub
# Check deployment status on Railway dashboard
```

---

## 📱 Mobile & Frontend Integration

The live API can be integrated with:
- Frontend web app (React, Vue, Angular)
- Mobile app (React Native, Flutter)
- Desktop app (Electron)
- Another backend service

### Example Frontend Integration
```javascript
// React example
const loginUser = async (email, password) => {
  const response = await fetch(
    'https://finance-dashboard-backend-production.railway.app/api/users/login',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    }
  );
  const { data } = await response.json();
  localStorage.setItem('token', data.token);
  return data.user;
};

// Get records
const getRecords = async (token) => {
  const response = await fetch(
    'https://finance-dashboard-backend-production.railway.app/api/records',
    {
      headers: { 'Authorization': `Bearer ${token}` }
    }
  );
  return response.json();
};
```

---

## 🐛 Troubleshooting

### "Connection refused"
- Check Railway deployment status
- Ensure MongoDB Atlas whitelist includes Railway IPs
- Check environment variables are set

### "Invalid token"
- Re-login to get fresh token
- Tokens expire after 7 days
- Include "Bearer " prefix in Authorization header

### "Permission denied"
- Verify user role (Viewer can't create records)
- Use Admin account to test all features
- Check RBAC in API docs

### "Database error"
- Verify MongoDB URI is correct
- Check connection string in .env
- Ensure MongoDB Atlas cluster is active

---

## 📞 Support

For questions about the live API:
1. Check Swagger UI documentation at `/api-docs`
2. Review error messages for hints
3. Test with provided credentials
4. Check Railway logs for server errors

---

**Live Demo Status**: ✅ Active  
**Last Updated**: January 2026  
**API Version**: 1.0.0  
**Base URL**: `https://finance-dashboard-backend-production.railway.app`
