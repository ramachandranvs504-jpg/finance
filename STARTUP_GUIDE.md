# 🚀 Complete Startup & Verification Guide

## Getting Started in 5 Minutes

### Step 1: Start MongoDB
```bash
# If MongoDB is installed locally
mongod

# Or use MongoDB Atlas (cloud) - update MONGODB_URI in .env
```

### Step 2: Install Dependencies (if not already done)
```bash
npm install
```

### Step 3: Build TypeScript
```bash
npm run build
```

### Step 4: Load Sample Data (Optional)
```bash
npm run seed
```

This will create:
- 4 sample users with different roles
- 50 sample financial records
- Test accounts ready to use

### Step 5: Start the Server
```bash
npm start
```

Expected output:
```
✓ MongoDB connected successfully

╔════════════════════════════════════════════════════════╗
║    Finance Dashboard Backend Server Started          ║
║    Port: 3000                                 ║
║    Environment: development                       ║
║    MongoDB: mongodb://localhost:27017/finance_dashbo...   ║
╚════════════════════════════════════════════════════════╝
```

## Verification Steps

### ✅ Step 1: Health Check
```bash
# In another terminal
curl http://localhost:3000/health

# Expected response
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.123Z",
  "uptime": 2.456
}
```

### ✅ Step 2: API Index
```bash
curl http://localhost:3000/api

# Expected response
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

### ✅ Step 3: Open Swagger API Documentation
Open your browser and navigate to:
```
http://localhost:3000/api-docs
```

You should see:
- **Title**: "Finance Dashboard Backend API"
- **Version**: 1.0.0
- **All endpoints documented** with interactive testing

### ✅ Step 4: Test Login Endpoint
In Swagger UI or using curl:

```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@financedashboard.com",
    "password": "AdminPassword123!"
  }'

# Expected response
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "...",
      "name": "Admin User",
      "email": "admin@financedashboard.com",
      "role": "Admin",
      "status": "active"
    }
  }
}
```

### ✅ Step 5: Run Automated Tests
```bash
npm run test:api
```

This will run through all major endpoints and report status.

## Test Credentials

Use these accounts to test different roles:

| Email | Password | Role | Access |
|-------|----------|------|--------|
| admin@financedashboard.com | AdminPassword123! | Admin | All features |
| analyst@financedashboard.com | AnalystPassword123! | Analyst | Records + Analytics |
| viewer@financedashboard.com | ViewerPassword123! | Viewer | Read-only |
| bob.analyst@financedashboard.com | BobPassword123! | Analyst | Records + Analytics |

## Common Issues & Solutions

### ❌ "Port 3000 already in use"
```bash
# Windows
netstat -ano | findstr :3000
# Linux/Mac
lsof -i :3000

# Kill the process (if comfortable doing so)
# Or use different PORT in .env
```

### ❌ "MongoDB connection refused"
```bash
# Ensure MongoDB is running
mongod

# Or update MONGODB_URI in .env to your Atlas connection string
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/finance_dashboard
```

### ❌ "No suitable version found for swagger-jsdoc"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### ❌ "Token invalid" in Swagger
- Click the "Authorize" button at the top
- Re-login to get a fresh token
- Paste the new token in the modal

## Interactive Testing with Swagger UI

### 1. Open API Docs
```
http://localhost:3000/api-docs
```

### 2. Test Endpoints in This Order

**A. Authentication** (Public endpoint)
- Click `POST /api/users/login`
- Click "Try it out"
- Enter credentials
- Click "Execute"
- Copy the token from response

**B. Authorize**
- Click green "Authorize" button at top
- Paste token in the field
- Click "Authorize"
- Click "Close"

**C. Test Protected Endpoints**
- Try `GET /api/users`
- Try `GET /api/records`
- Try `GET /api/records/dashboard/statistics`

### 3. Test Different Roles
Repeat steps A-C with each test user to see role-based access control

## Performance Verification

### Check Response Times
Use curl with timing information:
```bash
curl -w "\nTime: %{time_total}s\n" \
  -H "Authorization: Bearer {token}" \
  http://localhost:3000/api/records
```

Expected: < 100ms for cached, < 500ms for complex queries

### Load Testing (Optional)
```bash
# Install Apache Bench
# ab -n 100 -c 10 http://localhost:3000/health

# Or use wrk
# wrk -t4 -c100 -d30s http://localhost:3000/health
```

## Database Verification

### Verify Sample Data
```bash
# Connect to MongoDB
mongodb

# List databases
show databases

# Use finance_dashboard
use finance_dashboard

# Count users
db.users.count()  # Should be 4 if seeded

# Count records
db.records.count()  # Should be 50 if seeded

# View a sample user
db.users.findOne()
```

## Development Mode

For development with auto-reload:
```bash
npm run dev
```

This runs with nodemon and ts-node for hot reloading during development.

## Production Preparation

### Build for Production
```bash
npm run build

# This creates /dist directory with compiled JavaScript
```

### Environment for Production
```bash
# Create .env with production values
NODE_ENV=production
PORT=3000
JWT_SECRET=very_long_secure_random_string_change_this
MONGODB_URI=mongodb+srv://produser:password@cluster.mongodb.net/finance_dashboard
```

### Run in Production
```bash
# Start with process manager (PM2, systemd, docker, etc)
npm start

# Or with PM2
pm2 start dist/index.js --name "finance-dashboard"
```

## Documentation Files

Your project includes comprehensive documentation:

| File | Purpose |
|------|---------|
| README.md | Complete project overview and API reference |
| SWAGGER_GUIDE.md | Detailed guide to Swagger UI and testing |
| STARTUP_GUIDE.md | This file - getting started |
| SETUP.md | Initial setup instructions |
| ARCHITECTURE.md | System design and patterns |
| API_EXAMPLES.md | Curl command examples |
| QUICK_REFERENCE.md | Quick command reference |
| INDEX.md | Documentation index |

## Next Steps

1. ✅ Start the server (`npm start`)
2. ✅ Open Swagger UI (http://localhost:3000/api-docs)
3. ✅ Test endpoints with sample credentials
4. ✅ Load sample data (`npm run seed`)
5. ✅ Integrate with frontend application
6. ✅ Deploy to production using guides in README.md

## Support Resources

- **API Swagger UI**: http://localhost:3000/api-docs
- **Health Check**: http://localhost:3000/health
- **API Index**: http://localhost:3000/api
- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas
- **Express.js Docs**: https://expressjs.com/
- **JWT Guide**: https://jwt.io/

---

**Last Updated**: January 2024  
**Version**: 1.0.0
