function notFound(req, res) {
  res.status(404).json({ ok: false, message: "Not found" });
}

// Express 5 forwards rejected promises from async handlers here,
// so routes don't need their own try/catch.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ ok: false, message: err.message });
  }
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    ok: false,
    message: status >= 500 ? "Server error" : err.message,
  });
}

module.exports = { notFound, errorHandler };
