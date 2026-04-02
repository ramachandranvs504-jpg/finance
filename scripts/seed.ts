/**
 * Database Seed Script
 * Populates MongoDB with sample data for testing and demonstration
 * Run: npm run seed
 */

import mongoose from "mongoose";
import bcryptjs from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

// Define interfaces
interface IUser {
  name: string;
  email: string;
  password: string;
  role: "Viewer" | "Analyst" | "Admin";
  status: "active" | "inactive";
}

interface IRecord {
  amount: number;
  type: "Income" | "Expense";
  category: string;
  date: Date;
  notes?: string;
  createdBy: string;
}

// Sample data
const sampleUsers: IUser[] = [
  {
    name: "Admin User",
    email: "admin@financedashboard.com",
    password: "AdminPassword123!",
    role: "Admin",
    status: "active",
  },
  {
    name: "John Analyst",
    email: "analyst@financedashboard.com",
    password: "AnalystPassword123!",
    role: "Analyst",
    status: "active",
  },
  {
    name: "Jane Viewer",
    email: "viewer@financedashboard.com",
    password: "ViewerPassword123!",
    role: "Viewer",
    status: "active",
  },
  {
    name: "Bob Analyst",
    email: "bob.analyst@financedashboard.com",
    password: "BobPassword123!",
    role: "Analyst",
    status: "active",
  },
];

const categories = [
  "Salary",
  "Freelance",
  "Investment",
  "Travel",
  "Food",
  "Entertainment",
  "Utilities",
  "Shopping",
  "Healthcare",
  "Education",
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/finance_dashboard";
    await mongoose.connect(mongoUri);
    console.log("✓ Connected to MongoDB");

    // Get collections
    const db = mongoose.connection.db!;
    const usersCollection = db.collection("users");
    const recordsCollection = db.collection("records");

    // Clear existing data
    await usersCollection.deleteMany({});
    await recordsCollection.deleteMany({});
    console.log("✓ Cleared existing data");

    // Hash passwords and insert users
    const hashedUsers = await Promise.all(
      sampleUsers.map(async (user) => ({
        ...user,
        password: await bcryptjs.hash(user.password, 10),
        createdAt: new Date(),
        updatedAt: new Date(),
      }))
    );

    const userResult = await usersCollection.insertMany(hashedUsers);
    const userIds = Object.values(userResult.insertedIds);
    console.log(`✓ Created ${userIds.length} sample users`);

    // Create sample financial records
    const records: IRecord[] = [];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 90); // 90 days ago

    // Generate records for each user (first 2 users - Admin and Analyst)
    for (let i = 0; i < 50; i++) {
      const createdBy = userIds[i % 2]; // Alternate between admin and analyst
      const recordDate = new Date(startDate);
      recordDate.setDate(recordDate.getDate() + (i % 90));

      const isIncome = Math.random() > 0.6;
      records.push({
        amount: isIncome ? Math.random() * 5000 + 1000 : Math.random() * 3000 + 100,
        type: isIncome ? "Income" : "Expense",
        category: categories[Math.floor(Math.random() * categories.length)],
        date: recordDate,
        notes: isIncome ? "Income transaction" : "Expense transaction",
        createdBy: createdBy.toString(),
      });
    }

    // Insert records with timestamps
    const recordsWithTimestamps = records.map((record) => ({
      ...record,
      isDeleted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    const recordResult = await recordsCollection.insertMany(recordsWithTimestamps);
    console.log(`✓ Created ${recordResult.insertedCount} sample financial records`);

    // Display seed summary
    console.log("\n╔════════════════════════════════════════════════════════╗");
    console.log("║           Database Seed Completed Successfully        ║");
    console.log("╠════════════════════════════════════════════════════════╣");
    console.log("║ Sample Users:                                          ║");
    sampleUsers.forEach((user, i) => {
      const padding = " ".repeat(Math.max(0, 50 - user.email.length - user.role.length));
      console.log(`║   ${i + 1}. ${user.email}${padding}${user.role} ║`);
    });
    console.log("║                                                        ║");
    console.log("║ Test Credentials:                                      ║");
    console.log("║   Email: admin@financedashboard.com                   ║");
    console.log("║   Password: AdminPassword123!                         ║");
    console.log("║   (All sample users have similar password pattern)    ║");
    console.log("║                                                        ║");
    console.log(`║ Financial Records Created: ${recordResult.insertedCount.toString().padEnd(33)}║`);
    console.log("║ Users Created: 4                                        ║");
    console.log("║ Time Range: Last 90 days                               ║");
    console.log("╚════════════════════════════════════════════════════════╝\n");

    process.exit(0);
  } catch (error) {
    console.error("✗ Seed failed:", error);
    process.exit(1);
  }
}

seedDatabase();
