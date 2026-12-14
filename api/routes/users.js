const router = require("express").Router();
const bcrypt = require("bcryptjs");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const Users = require("../models/Users.js");
const auth = require("../middleware/auth.js");

const fail = (res, status, message) => res.status(status).json({ ok: false, message });

// POST /api/users/register  { email, password, passwordConfirmation }
router.post("/register", async (req, res) => {
  const { email, password, passwordConfirmation } = req.body;
  if (!email || !password || !passwordConfirmation) {
    return fail(res, 400, "All fields required");
  }
  if (!validator.isEmail(email)) return fail(res, 400, "Invalid Email");
  if (password.length < 8) {
    return fail(res, 400, "Password must have at least 8 characters.");
  }
  if (password !== passwordConfirmation) {
    return fail(res, 400, "Passwords must match");
  }
  const normalized = email.toLowerCase();
  if (await Users.findOne({ email: normalized })) {
    return fail(res, 409, "Email already registered");
  }
  const hash = await bcrypt.hash(password, 10);
  await Users.create({ email: normalized, password: hash });
  res.status(201).json({ ok: true, message: "Successfully registered" });
});

// POST /api/users/login  { email, password }
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return fail(res, 400, "All fields are required");
  if (!validator.isEmail(email)) return fail(res, 400, "Invalid Email");

  const user = await Users.findOne({ email: email.toLowerCase() });
  const match = user && (await bcrypt.compare(password, user.password));
  if (!match) return fail(res, 401, "User not found or wrong password");

  const token = jwt.sign({ userEmail: user.email }, process.env.JWT_SECRET, {
    expiresIn: "365days",
  });
  res.json({ ok: true, message: "Welcome back", token, email: user.email });
});

// GET /api/users/me  -> verifies the token, returns the logged-in user
router.get("/me", auth, (req, res) => {
  res.json({ ok: true, user: req.user });
});

module.exports = router;
