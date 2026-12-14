const jwt = require("jsonwebtoken");

// Verifies the JWT from the Authorization header and sets req.user.
// Accepts "Bearer <token>" as well as a bare token.
function auth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : header;
  if (!token) {
    return res.status(401).json({ ok: false, message: "Not logged in" });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { email: payload.userEmail };
    next();
  } catch {
    res.status(401).json({ ok: false, message: "Invalid or expired token" });
  }
}

module.exports = auth;
