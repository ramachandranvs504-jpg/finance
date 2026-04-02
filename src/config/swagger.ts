import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Finance Dashboard Backend API",
      version: "1.0.0",
      description:
        "Comprehensive RESTful API for Finance Dashboard application with user management, JWT authentication, financial records tracking, and advanced analytics.",
      contact: {
        name: "Development Team",
        email: "dev@financedashboard.com",
      },
      license: {
        name: "MIT",
        url: "https://opensource.org/licenses/MIT",
      },
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development Server",
      },
      {
        url: "https://api.financedashboard.com",
        description: "Production Server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "JWT Authorization header using the Bearer scheme",
        },
      },
      schemas: {
        User: {
          type: "object",
          required: ["name", "email", "password", "role"],
          properties: {
            _id: {
              type: "string",
              format: "uuid",
              description: "MongoDB object ID",
            },
            name: {
              type: "string",
              example: "John Doe",
              description: "User's full name",
            },
            email: {
              type: "string",
              format: "email",
              example: "john@example.com",
              description: "User's email address (unique)",
            },
            password: {
              type: "string",
              format: "password",
              description: "Hashed password (never returned in responses)",
            },
            role: {
              type: "string",
              enum: ["Viewer", "Analyst", "Admin"],
              example: "Analyst",
              description: "User role for RBAC",
            },
            status: {
              type: "string",
              enum: ["active", "inactive"],
              example: "active",
              description: "User account status",
            },
            createdAt: {
              type: "string",
              format: "date-time",
              description: "Record creation timestamp",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              description: "Record last update timestamp",
            },
          },
        },
        FinancialRecord: {
          type: "object",
          required: ["amount", "type", "category", "date"],
          properties: {
            _id: {
              type: "string",
              format: "uuid",
              description: "MongoDB object ID",
            },
            amount: {
              type: "number",
              format: "double",
              example: 1500.5,
              description: "Transaction amount",
            },
            type: {
              type: "string",
              enum: ["Income", "Expense"],
              example: "Expense",
              description: "Transaction type",
            },
            category: {
              type: "string",
              example: "Travel",
              description: "Transaction category",
            },
            date: {
              type: "string",
              format: "date",
              example: "2024-01-15",
              description: "Transaction date",
            },
            notes: {
              type: "string",
              example: "Business flight to NYC",
              description: "Optional transaction notes",
            },
            createdBy: {
              type: "string",
              format: "uuid",
              description: "User ID who created this record",
            },
            isDeleted: {
              type: "boolean",
              example: false,
              description: "Soft delete flag",
            },
            createdAt: {
              type: "string",
              format: "date-time",
              description: "Record creation timestamp",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              description: "Record last update timestamp",
            },
          },
        },
        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              format: "email",
              example: "john@example.com",
            },
            password: {
              type: "string",
              format: "password",
              example: "SecurePassword123!",
            },
          },
        },
        CreateUserRequest: {
          type: "object",
          required: ["name", "email", "password", "role"],
          properties: {
            name: {
              type: "string",
              example: "Jane Smith",
            },
            email: {
              type: "string",
              format: "email",
              example: "jane@example.com",
            },
            password: {
              type: "string",
              format: "password",
              example: "SecurePassword123!",
            },
            role: {
              type: "string",
              enum: ["Viewer", "Analyst", "Admin"],
              example: "Analyst",
            },
            status: {
              type: "string",
              enum: ["active", "inactive"],
              example: "active",
            },
          },
        },
        UpdateUserRequest: {
          type: "object",
          properties: {
            name: {
              type: "string",
              example: "Jane Smith",
            },
            email: {
              type: "string",
              format: "email",
              example: "jane.smith@example.com",
            },
            role: {
              type: "string",
              enum: ["Viewer", "Analyst", "Admin"],
              example: "Analyst",
            },
          },
        },
        UpdateStatusRequest: {
          type: "object",
          required: ["status"],
          properties: {
            status: {
              type: "string",
              enum: ["active", "inactive"],
              example: "active",
            },
          },
        },
        CreateRecordRequest: {
          type: "object",
          required: ["amount", "type", "category", "date"],
          properties: {
            amount: {
              type: "number",
              format: "double",
              example: 1500.5,
            },
            type: {
              type: "string",
              enum: ["Income", "Expense"],
              example: "Expense",
            },
            category: {
              type: "string",
              example: "Travel",
            },
            date: {
              type: "string",
              format: "date",
              example: "2024-01-15",
            },
            notes: {
              type: "string",
              example: "Business trip expense",
            },
          },
        },
        UpdateRecordRequest: {
          type: "object",
          properties: {
            amount: {
              type: "number",
              format: "double",
              example: 1600.75,
            },
            type: {
              type: "string",
              enum: ["Income", "Expense"],
              example: "Expense",
            },
            category: {
              type: "string",
              example: "Travel",
            },
            date: {
              type: "string",
              format: "date",
              example: "2024-01-15",
            },
            notes: {
              type: "string",
              example: "Updated business trip expense",
            },
          },
        },
        AuthResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            data: {
              type: "object",
              properties: {
                token: {
                  type: "string",
                  example:
                    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                },
                user: {
                  $ref: "#/components/schemas/User",
                },
              },
            },
          },
        },
        SuccessResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            data: {
              type: "object",
            },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: false,
            },
            error: {
              type: "object",
              properties: {
                message: {
                  type: "string",
                  example: "Invalid credentials",
                },
                statusCode: {
                  type: "integer",
                  example: 401,
                },
                code: {
                  type: "string",
                  example: "AUTHENTICATION_ERROR",
                },
              },
            },
          },
        },
        Statistics: {
          type: "object",
          properties: {
            totalIncome: {
              type: "number",
              example: 50000,
            },
            totalExpense: {
              type: "number",
              example: 35000,
            },
            totalRecords: {
              type: "integer",
              example: 45,
            },
            incomeRecords: {
              type: "integer",
              example: 20,
            },
            expenseRecords: {
              type: "integer",
              example: 25,
            },
            netBalance: {
              type: "number",
              example: 15000,
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ["./src/routes/*.ts"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
