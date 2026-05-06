// config/db.js
const mongoose = require("mongoose");
require("dotenv").config();   // ✅ load .env

const connectDB = async () => {
  console.log("MONGO_URI = ", process.env.MONGO_URI); // DEBUG: check value

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;