# Setup Guide - Finance Dashboard Backend

Complete step-by-step guide to set up and run the Finance Dashboard backend.

---

## 📋 Prerequisites

Before starting, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** (local or Atlas)
- **Git** (optional, for cloning)
- **Postman/Insomnia** (optional, for API testing)

### Verify Installation

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check MongoDB (if installed locally)
mongod --version
```

---

## 🔧 Step 1: Initial Setup

### 1.1 Clone or Extract Project
```bash
# If you have git
git clone <repository-url>
cd finance-dashboard-backend

# Or navigate to the extracted folder
cd finance-dashboard-backend
```

### 1.2 Install Dependencies
```bash
npm install
```

This will install all required packages listed in `package.json`:
- Express.js
- MongoDB & Mongoose
- JWT & bcryptjs
- Joi validators
- TypeScript
- And development tools

---

## 🗄️ Step 2: Database Setup

### Option A: Local MongoDB

#### Windows
1. Download MongoDB Community Edition from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Run installer and follow instructions
3. Verify installation:
```bash
mongod --version
```

#### macOS (using Homebrew)
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu/Debian)
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

#### Verify MongoDB is Running
```bash
mongosh  # or mongo (older versions)
# Should connect to MongoDB shell
exit
```

### Option B: MongoDB Atlas (Cloud)

1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new project and cluster
4. Get connection string (should look like):
   ```
   mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true
   ```
5. Copy this URL to `.env` file (see Step 3)

---

## ⚙️ Step 3: Environment Configuration

### 3.1 Create .env File

Copy the `.env.example` to `.env`:

```bash
cp .env.example .env
```

### 3.2 Configure .env

Edit `.env` file and set the following values:

#### For Local MongoDB:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/finance_dashboard
JWT_SECRET=your_super_secret_key_change_in_production_2024!
JWT_EXPIRY=7d
RATE_LIMIT_WINDOW_MS=15000
RATE_LIMIT_MAX_REQUESTS=100
LOG_LEVEL=debug
```

#### For MongoDB Atlas (Cloud):
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/finance_dashboard?retryWrites=true
JWT_SECRET=your_super_secret_key_change_in_production_2024!
JWT_EXPIRY=7d
RATE_LIMIT_WINDOW_MS=15000
RATE_LIMIT_MAX_REQUESTS=100
LOG_LEVEL=debug
```

Replace `username`, `password`, and `cluster` with your actual MongoDB credentials.

⚠️ **Important**: 
- Never commit `.env` to version control
- Change `JWT_SECRET` in production
- Use strong database passwords

---

## 🚀 Step 4: Build & Run

### 4.1 Development Mode (with Hot Reload)

Start the development server with automatic restart on file changes:

```bash
npm run dev
```

Expected output:
```
╔════════════════════════════════════════════════════════╗
║    Finance Dashboard Backend Server Started          ║
║                                                      ║
║    Port: 3000                                         ║
║    Environment: development                           ║
║    MongoDB: mongodb://localhost:27017/...            ║
╚════════════════════════════════════════════════════════╝
```

### 4.2 Production Build

Build TypeScript to JavaScript:

```bash
npm run build
```

This creates a `dist/` directory with compiled JavaScript files.

### 4.3 Production Run

Start the compiled server:

```bash
npm start
```

---

## ✅ Step 5: Verify Server is Running

Test the server with a health check endpoint:

```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T12:00:00Z",
  "uptime": 10.234
}
```

Or open in browser: `http://localhost:3000/health`

---

## 📝 Step 6: Create Initial Admin User

### Option 1: Using cURL

```bash
# First, login to get the structure (you'll need to modify for initial setup)
# For first run, we'll use the API to create admin
```

### Option 2: Using MongoDB Console

If you want to seed the database:

```bash
# Open MongoDB shell
mongosh

# Switch to database
use finance_dashboard

# View collections
show collections

# You can insert test data if needed
```

### Option 3: API Request

Once server is running, create admin user via API:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "Admin",
    "status": "active"
  }'
```

Note: First user creation might not require a token. Modify auth middleware if needed for initial setup.

---

## 🧪 Step 7: Test API Endpoints

### Basic Health Check
```bash
curl http://localhost:3000/health
```

### Login
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

Save the returned token for testing other endpoints.

### Get All Users (Admin)
```bash
curl -X GET http://localhost:3000/api/users \
  -H "Authorization: Bearer <your_token_here>"
```

### Create a Record
```bash
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token_here>" \
  -d '{
    "amount": 50.00,
    "type": "expense",
    "category": "Groceries",
    "notes": "Test record"
  }'
```

For more examples, see [API_EXAMPLES.md](./API_EXAMPLES.md)

---

## 🐛 Troubleshooting

### Issue: MongoDB Connection Error

**Error**: `MongooseError: Cannot connect to MongoDB`

**Solutions**:
1. Check if MongoDB is running: `mongod` (local) or verify Atlas connection string
2. Verify `MONGODB_URI` in `.env` is correct
3. Check MongoDB credentials (for Atlas)
4. Ensure MongoDB port 27017 is not blocked by firewall

### Issue: Port 3000 Already in Use

**Error**: `EADDRINUSE: address already in use :::3000`

**Solutions**:
```bash
# Change PORT in .env
PORT=3001

# Or kill process using port 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### Issue: JWT_SECRET Not Set

**Error**: `JWT_SECRET must be set`

**Solution**:
- Ensure `.env` file has `JWT_SECRET=<your_secret_here>`

### Issue: Module Not Found Errors

**Error**: `Cannot find module 'mongoose'`

**Solutions**:
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript Compilation Errors

**Error**: `error TS2307: Cannot find module`

**Solutions**:
```bash
# Rebuild TypeScript
npm run build

# Or clear dist folder and rebuild
rm -rf dist
npm run build
```

---

## 📊 Database Verification

### Check MongoDB Databases

```bash
mongosh
show dbs
use finance_dashboard
show collections
db.users.find()
db.records.find()
```

### Sample Data Check

```bash
# Count users
db.users.countDocuments()

# Count records
db.records.countDocuments()

# Find all active users
db.users.find({ status: "active" })
```

---

## 📚 Project Structure After Setup

After running `npm install`, your project should look like:

```
finance-dashboard-backend/
├── node_modules/              (Dependencies - created by npm install)
├── src/                        (TypeScript source code)
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── services/
│   ├── routes/
│   ├── middlewares/
│   ├── validators/
│   ├── utils/
│   ├── app.ts
│   └── index.ts
├── package.json
├── tsconfig.json
├── .env                        (Create from .env.example)
├── .env.example
├── README.md
└── API_EXAMPLES.md
```

---

## 🚀 Next Steps

1. **Review API Documentation**: See [README.md](./README.md)
2. **Test Endpoints**: Use [API_EXAMPLES.md](./API_EXAMPLES.md)
3. **Integrate with Frontend**: Use the base URL `http://localhost:3000/api`
4. **Set Up Environment Variables**: Customize `.env` for your environment
5. **Database Backups**: Set up MongoDB backups (especially for production)

---

## 🔒 Production Deployment Checklist

Before deploying to production:

- [ ] Change `JWT_SECRET` to a strong random value
- [ ] Set `NODE_ENV=production`
- [ ] Use secure MongoDB connection (Atlas with password)
- [ ] Enable HTTPS
- [ ] Set up environment variables via deployment platform
- [ ] Configure CORS for your frontend domain
- [ ] Set up rate limiting
- [ ] Enable database backups
- [ ] Configure logging and monitoring
- [ ] Use environment-specific JWT expiry
- [ ] Add API versioning
- [ ] Set up CI/CD pipeline

---

## 📞 Support & Resources

- **MongoDB Docs**: https://docs.mongodb.com/
- **Express Docs**: https://expressjs.com/
- **TypeScript Docs**: https://www.typescriptlang.org/
- **JWT Docs**: https://jwt.io/

---

**Last Updated**: January 2024  
**Tested On**: Node.js v18+, MongoDB v5.0+
