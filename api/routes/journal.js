const router = require("express").Router();
const Journal = require("../models/Journal.js");

// GET /api/journal?from=YYYY-MM-DD&to=YYYY-MM-DD
router.get("/", async (req, res) => {
  const { from, to } = req.query;
  if (!from || !to) {
    return res.status(400).json({ ok: false, message: "from and to are required" });
  }
  const posts = await Journal.find({
    user: req.user.email,
    date: { $gte: String(from), $lte: String(to) },
  });
  res.json({ ok: true, data: posts });
});

// POST /api/journal  { text, date }
router.post("/", async (req, res) => {
  const { text, date } = req.body;
  const post = await Journal.create({ text, date, user: req.user.email });
  res.status(201).json({ ok: true, data: post });
});

// PATCH /api/journal/:id  { text }
router.patch("/:id", async (req, res) => {
  const post = await Journal.findOneAndUpdate(
    { _id: req.params.id, user: req.user.email },
    { text: req.body.text },
    { new: true, runValidators: true },
  );
  if (!post) return res.status(404).json({ ok: false, message: "Post not found" });
  res.json({ ok: true, data: post });
});

module.exports = router;
