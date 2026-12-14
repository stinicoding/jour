require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const connectDB = require("./db.js");
const auth = require("./middleware/auth.js");
const { notFound, errorHandler } = require("./middleware/errors.js");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Frontend and API share an origin (Vite proxy in dev, Vercel rewrite in prod),
// so CORS is only needed if the frontend is hosted elsewhere.
if (process.env.CLIENT_URL) {
  app.use(cors({ origin: process.env.CLIENT_URL }));
}

//==========================================================================
app.use("/api", async (req, res, next) => {
  await connectDB();
  next();
});

app.use("/api/users", require("./routes/users.js"));
app.use("/api/habits", auth, require("./routes/habits.js"));
app.use("/api/habitlogs", auth, require("./routes/habitLog.js"));
app.use("/api/journal", auth, require("./routes/journal.js"));

app.use("/api", notFound);
//==========================================================================

if (process.env.NODE_ENV !== "production") {
  // Serve the built frontend (vite build -> ../dist) for local production-like runs
  const dist = path.join(__dirname, "..", "dist");
  app.use(express.static(dist));
  app.get("/{*splat}", (req, res) => res.sendFile(path.join(dist, "index.html")));

  const port = process.env.PORT || 4044;
  app.listen(port, () => console.log(`🚀 Listening on port: ${port} 🚀`));
}

app.use(errorHandler);

module.exports = app;
