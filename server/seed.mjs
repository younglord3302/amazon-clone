// seed.js
// Usage:
// 1. Create a .env file with MONGO_URI set to your MongoDB connection string
// 2. Run: node seed.js

import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

dotenv.config();

// --- Mongo Connection ---
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/amazon-clone";

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

// --- Models ---
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isAdmin: { type: Boolean, required: true, default: false },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    countInStock: { type: Number, required: true, default: 0 },
    image: { type: String, required: true },
    rating: { type: Number, required: true, default: 0 },
    numReviews: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
const Product = mongoose.model("Product", productSchema);

// --- Sample Data ---
const sampleUsers = [
  {
    name: "Admin User",
    email: "admin@example.com",
    password: "123456",
    isAdmin: true,
  },
  {
    name: "John Doe",
    email: "john@example.com",
    password: "123456",
    isAdmin: false,
  },
  {
    name: "Jane Doe",
    email: "jane@example.com",
    password: "123456",
    isAdmin: false,
  },
];

const sampleProducts = [
  {
    name: "Apple iPhone 15 Pro 128GB",
    description:
      "Latest Apple iPhone with A17 Pro chip, 6.1-inch OLED display, and advanced camera system.",
    brand: "Apple",
    category: "Electronics",
    price: 1299,
    countInStock: 25,
    image:
      "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.8,
    numReviews: 112,
  },
  {
    name: "Samsung 55\" 4K UHD Smart TV",
    description:
      "Smart TV with 4K UHD resolution, HDR, and built-in streaming apps.",
    brand: "Samsung",
    category: "Electronics",
    price: 699,
    countInStock: 40,
    image:
      "https://images.pexels.com/photos/1444416/pexels-photo-1444416.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.5,
    numReviews: 87,
  },
  {
    name: "Sony WH-1000XM5 Wireless Headphones",
    description:
      "Industry-leading noise-canceling wireless headphones with up to 30 hours of battery life.",
    brand: "Sony",
    category: "Electronics",
    price: 349,
    countInStock: 60,
    image:
      "https://images.pexels.com/photos/159775/headphones-music-earpads-earphones-159775.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.7,
    numReviews: 54,
  },
  {
    name: "Nike Air Max Running Shoes",
    description:
      "Comfortable and stylish running shoes suitable for everyday wear and workouts.",
    brand: "Nike",
    category: "Fashion",
    price: 129,
    countInStock: 80,
    image:
      "https://images.pexels.com/photos/999309/pexels-photo-999309.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.3,
    numReviews: 201,
  },
  {
    name: "Wooden Study Desk",
    description:
      "Minimalistic wooden desk perfect for home office, with cable management slot.",
    brand: "UrbanWood",
    category: "Furniture",
    price: 199,
    countInStock: 35,
    image:
      "https://images.pexels.com/photos/37347/office-freelancer-computer-business-37347.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.1,
    numReviews: 39,
  },
];

// --- Seed Function ---
const importData = async () => {
  try {
    await connectDB();

    console.log("Clearing existing data...");
    await User.deleteMany();
    await Product.deleteMany();

    console.log("Inserting users...");
    const hashedUsers = await Promise.all(
      sampleUsers.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      }))
    );

    const createdUsers = await User.insertMany(hashedUsers);
    const adminUser = createdUsers[0]._id;

    console.log("Inserting products...");
    const productsWithAdmin = sampleProducts.map((product) => ({
      ...product,
      // If you later link products to users, you can set user: adminUser here
    }));

    await Product.insertMany(productsWithAdmin);

    console.log("Data Imported!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

// --- Destroy Function (optional) ---
const destroyData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Product.deleteMany();

    console.log("Data Destroyed!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

// Run with: node seed.js or node seed.js -d
if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
