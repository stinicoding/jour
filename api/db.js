const mongoose = require("mongoose");

// Cache the connection promise so serverless invocations reuse one connection
// instead of reconnecting on every request.
let connection = null;

function connectDB() {
  if (!connection) {
    connection = mongoose.connect(process.env.MONGO).catch((error) => {
      connection = null; // allow the next request to retry
      throw error;
    });
  }
  return connection;
}

module.exports = connectDB;
