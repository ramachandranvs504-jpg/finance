# Architecture & Design Patterns

This document explains the architecture, design patterns, and code organization of the Finance Dashboard backend.

---

## 📐 Overall Architecture

The application follows a **Layered (N-Tier) Architecture** pattern:

```
┌─────────────────────────────────────┐
│        Routes Layer                 │  HTTP Requests/Responses
│  (Express Router, Request Handling) │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│      Controllers Layer              │  Business Logic Entry Point
│  (Request Validation, Response)     │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│       Services Layer                │  Core Business Logic
│  (Business Rules, Calculations)     │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│        Data Layer                   │  Database Queries
│  (Models, Repository Pattern)       │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│      Database (MongoDB)             │  Data Persistence
└─────────────────────────────────────┘
```

---

## 🏗️ Layer Descriptions

### 1. **Routes Layer** (`src/routes/`)

**Responsibility**: Define API endpoints and route requests to appropriate handlers

**Files**:
- `userRoutes.ts` - User management endpoints
- `recordRoutes.ts` - Financial record endpoints

**Key Concepts**:
```typescript
// Example from userRoutes.ts
router.post("/login", (req, res, next) => 
  userController.login(req, res, next)
);
```

**Benefits**:
- Separates endpoint definitions from business logic
- Easy to modify routes without touching controllers
- Central place to understand all API endpoints

---

### 2. **Controllers Layer** (`src/controllers/`)

**Responsibility**: Handle HTTP requests, validate input, and format responses

**Files**:
- `userController.ts` - User request handlers
- `recordController.ts` - Record request handlers

**Key Concepts**:
```typescript
// Example: createRecord controller
async createRecord(req: Request, res: Response, next: NextFunction) {
  try {
    // 1. Validate request body
    const { error, value } = createRecordSchema.validate(req.body);
    if (error) return res.status(400).json(errorResponse(...));
    
    // 2. Call service to process business logic
    const record = await recordService.createRecord({
      ...value,
      createdBy: req.user!.id,
    });
    
    // 3. Return formatted response
    res.status(201).json(successResponse(record, "...", 201));
  } catch (err) {
    next(err); // Pass to error handler
  }
}
```

**Responsibilities**:
- Input validation using Joi schemas
- Authorization checks (via middleware)
- Call appropriate service methods
- Format and send responses
- Pass errors to error handler middleware

**Benefits**:
- Centralized request handling
- Consistent validation across endpoints
- Easy to test HTTP behavior

---

### 3. **Services Layer** (`src/services/`)

**Responsibility**: Implement core business logic and rules

**Files**:
- `userService.ts` - User business logic
- `recordService.ts` - Record business logic

**Key Concepts**:
```typescript
// Example: getUserById service
async getUserById(userId: string): Promise<IUser> {
  const user = await User.findById(userId);
  if (!user) {
    throw new NotFoundError("User");
  }
  return user;
}
```

**Responsibilities**:
- User authentication and password hashing
- Data validation and transformation
- Business rule enforcement
- Database query optimization
- Error handling and custom exceptions

**Benefits**:
- Reusable across multiple controllers
- Easy to test business logic in isolation
- Clear separation from HTTP handling
- Single Responsibility Principle

---

### 4. **Models Layer** (`src/models/`)

**Responsibility**: Define database schemas and data structures

**Files**:
- `User.ts` - User schema and model
- `Record.ts` - Financial record schema and model

**Key Concepts**:
```typescript
// User Schema
const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, minlength: 3 },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["Viewer", "Analyst", "Admin"] },
    // ... more fields
  },
  { timestamps: true }
);

// Indexes for performance
userSchema.index({ email: 1 });
```

**Responsibilities**:
- Define data structure and validation rules
- Ensure data integrity at database level
- Create indexes for query optimization
- Add timestamps (createdAt, updatedAt)

**Benefits**:
- Central schema definition
- Type safety with TypeScript interfaces
- Automatic validation
- Database performance optimization

---

## 🔐 Middleware Architecture

### Authentication Flow

```
┌─────────────────┐
│  HTTP Request   │
└────────┬────────┘
         │
         ▼
┌──────────────────────────────────┐
│  Helmet Middleware               │  Security headers
│  CORS Middleware                 │  Enable cross-origin
│  JSON Parser Middleware          │  Parse body
└────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  Route Handlers                  │
│                                  │
│  ┌──────────────────────────┬──┐ │
│  │  authenticateToken       │  │ │  JWT validation
│  │  (extracts & validates)  │  │ │
│  └──────────────┬───────────┘  │ │
│                 │              │ │
│  ┌──────────────▼───────────┐  │ │
│  │  authorize()             │  │ │  Role checking
│  │  (checks user.role)      │  │ │
│  └──────────────┬───────────┘  │ │
│                 │              │ │
│  ┌──────────────▼───────────┐  │ │
│  │  Controller Handler      │  │ │
│  │  (business logic)        │  │ │
│  └──────────────┬───────────┘  │ │
└────────────────┬────────────────┘
                 │
                 ▼
         ┌───────────────┐
         │  Send Response│
         └───────────────┘
```

**Middleware Files** (`src/middlewares/`):

1. **auth.ts** - JWT verification and RBAC
   ```typescript
   authenticateToken()    // Verify JWT token
   authorize()            // Check user role
   requireAdmin()         // Shorthand for admin check
   requireAnalystOrAdmin() // Shorthand for analyst+admin
   ```

2. **errorHandler.ts** - Centralized error handling
   ```typescript
   errorHandler()   // Convert errors to HTTP responses
   notFoundHandler() // Handle 404 routes
   ```

---

## 📊 Data Flow Example: Creating a Record

```
1. HTTP POST /api/records
   ├─ Middleware: authenticateToken (validate JWT, attach user)
   ├─ Middleware: authorize("Analyst", "Admin") (check role)
   │
2. recordController.createRecord()
   ├─ Validate schema with Joi
   ├─ Call recordService.createRecord()
   │
3. recordService.createRecord()
   ├─ Prepare data
   ├─ Call Record.create() (MongoDB)
   ├─ Return populated record
   │
4. MongoDB Insert
   ├─ Validate against schema
   ├─ Check indexes
   ├─ Store in database
   │
5. Response
   ├─ Created record
   ├─ 201 status code
   ├─ Success message
```

---

## 🔄 Design Patterns Used

### 1. **MVC Pattern** (Model-View-Controller)
- **Model**: User, Record schemas
- **View**: JSON responses (handled by Express)
- **Controller**: User/Record controllers handle requests

### 2. **Service Layer Pattern**
- Encapsulates business logic
- Reusable across multiple controllers
- Easy to unit test

### 3. **Repository Pattern** (Implicit)
- Database queries are centralized in services
- Models define schema, services handle queries
- Single point of data access

### 4. **Middleware Pipeline**
- Chain of responsibility pattern
- Each middleware performs specific task
- Centralized error handling at end

### 5. **Custom Exception Classes**
```typescript
class AppError extends Error { }
class ValidationError extends AppError { }
class AuthenticationError extends AppError { }
class AuthorizationError extends AppError { }
class NotFoundError extends AppError { }
```

Benefits:
- Type-safe error handling
- Proper HTTP status codes
- Consistent error responses

### 6. **Configuration Management**
- All config in `config/index.ts`
- Environment variables via `.env`
- Single source of truth

---

## 🔒 RBAC (Role-Based Access Control) Implementation

### Role Definitions
```
Viewer
├─ Can: View records (GET)
├─ Can: View dashboard (read-only)
└─ Cannot: Create/Update/Delete

Analyst
├─ Can: All Viewer permissions
├─ Can: Create records (POST)
├─ Can: Update own records (PUT)
├─ Can: Delete own records (DELETE)
└─ Can: View analytics

Admin
├─ Can: All Analyst permissions
├─ Can: Create/Update/Delete users
├─ Can: View all records (not just own)
├─ Can: Manage user roles
└─ Can: View system analytics
```

### Implementation

```typescript
// In routes:
router.post("/records", 
  authenticateToken,           // Verify user is logged in
  authorize("Analyst", "Admin"), // Check role
  (req, res) => recordController.createRecord(req, res)
);

// In middleware:
export function authorize(...allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!allowedRoles.includes(req.user!.role)) {
      return next(new AuthorizationError(...));
    }
    next();
  };
}
```

---

## 💾 Data Relationships

```
User
├─ One-to-Many: Records (user creates many records)
└─ Indexed fields: email, status, role

Record
├─ References: User (createdBy)
├─ Indexed fields: createdBy, date, type, category, isDeleted
└─ Soft delete: isDeleted flag (data not removed, just marked)
```

**Why soft delete?**
- Data recovery capability
- Audit trail preservation
- Compliance and legal requirements
- Query filtering (exclude deleted)

---

## 🧪 Testing Strategy

### Unit Tests (Service Layer)
```typescript
// Test business logic in isolation
describe("UserService", () => {
  describe("createUser", () => {
    it("should create user with hashed password", async () => {
      // Mock Database
      // Call service
      // Assert result
    });
  });
});
```

### Integration Tests (Controller + Service)
```typescript
// Test full request flow
describe("POST /api/users/login", () => {
  it("should return token on valid credentials", async () => {
    // Setup test data
    // Make request
    // Verify response and token
  });
});
```

### E2E Tests (Full API)
```typescript
// Test real database and API
describe("User Management Flow", () => {
  it("should create user and login", async () => {
    // Create user
    // Login
    // Verify token works
  });
});
```

---

## 📈 Performance Optimization

### 1. **Database Indexes**
```typescript
userSchema.index({ email: 1 });          // Fast email lookup
recordSchema.index({ createdBy: 1 });    // Fast user records lookup
recordSchema.index({ date: -1 });        // Fast chronological queries
recordSchema.index({ createdBy: 1, date: -1 }); // Compound index
```

### 2. **Aggregation Queries**
```typescript
// Efficient for analytics (done in database, not app)
Record.aggregate([
  { $match: { createdBy: userId, isDeleted: false } },
  {
    $group: {
      _id: "$category",
      total: { $sum: "$amount" },
      count: { $sum: 1 }
    }
  }
]);
```

### 3. **Population (Field Selection)**
```typescript
// Only select needed fields
Record.find().populate("createdBy", "name email"); // Not password
```

### 4. **Pagination**
```typescript
// Limit data transfer for large datasets
skip((page - 1) * limit).limit(limit)
```

---

## 🔄 Error Handling Flow

```
┌──────────────────────┐
│  Error Occurs        │
│  (validation, DB)    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Controller catch()  │
│  next(err)           │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Error Handler Middleware        │
│  - Check error type              │
│  - Get status code               │
│  - Format response               │
│  - Return to client              │
└──────────────────────────────────┘
```

**Error Classification**:
```typescript
if (err instanceof AppError) {
  // Custom application errors
  return res.status(err.statusCode).json(...);
}

if (err.name === "ValidationError") {
  // Mongoose validation
  return res.status(400).json(...);
}

if ((err as any).code === 11000) {
  // MongoDB duplicate key
  return res.status(400).json(...);
}

// Default: 500 Internal Server Error
```

---

## 📦 Dependency Injection (Implicit)

While not using explicit DI containers, the code follows DI principles:

```typescript
// Service exports singleton instance
export const userService = new UserService();

// Controller uses injected service
export class UserController {
  async someMethod() {
    const result = await userService.someMethod();
  }
}
```

**Better approach would be** to pass services to controllers:
```typescript
export class UserController {
  constructor(private userService: UserService) {}
  
  async someMethod() {
    const result = await this.userService.someMethod();
  }
}
```

---

## 🚀 Scalability Considerations

### Current Architecture Supports
- Multiple users and records
- Filtering and pagination
- Analytics aggregation
- Geographic distribution (MongoDB Atlas)

### For Better Scalability
1. **Caching Layer**: Redis for frequently accessed data
2. **Queue System**: Bull/RabbitMQ for async tasks
3. **Microservices**: Split by domain (users, records, analytics)
4. **Database Sharding**: Partition data by userId
5. **API Gateway**: Load balancing and rate limiting
6. **CDN**: For static assets

---

## 📚 Key Files & Responsibilities

| File | Purpose |
|------|---------|
| `config/index.ts` | Environment config loader |
| `config/database.ts` | MongoDB connection |
| `models/*.ts` | Schema definitions |
| `services/*.ts` | Business logic |
| `controllers/*.ts` | Request handling |
| `routes/*.ts` | Endpoint definitions |
| `middlewares/auth.ts` | JWT & RBAC |
| `middlewares/errorHandler.ts` | Error responses |
| `validators/*.ts` | Input validation schemas |
| `utils/jwt.ts` | Token generation/verification |
| `utils/password.ts` | Password hashing |
| `app.ts` | Express app setup |
| `index.ts` | Server entry point |

---

## 🔍 Code Quality Standards

1. **TypeScript Strict Mode**: Full type safety
2. **Interface Definitions**: Clear contracts
3. **Error Handling**: Try-catch with custom errors
4. **Validation**: Joi schemas for all inputs
5. **Comments**: Explain "why", not "what"
6. **Naming**: Clear, descriptive names
7. **DRY**: No code duplication
8. **SOLID Principles**: Followed where applicable

---

## 📝 Summary

The Finance Dashboard backend uses a **clean, layered architecture** that:
- ✅ Separates concerns across layers
- ✅ Makes code easy to test and maintain
- ✅ Follows SOLID principles
- ✅ Scales well for new features
- ✅ Provides clear error handling
- ✅ Implements proper security with RBAC

Each layer has a specific responsibility, making the codebase organized, maintainable, and professional-grade.

---

**Last Updated**: January 2024
