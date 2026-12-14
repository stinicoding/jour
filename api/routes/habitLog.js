const router = require("express").Router();
const HabitLog = require("../models/HabitLog.js");
const Habits = require("../models/Habits.js");

// GET /api/habitlogs?from=YYYY-MM-DD&to=YYYY-MM-DD
router.get("/", async (req, res) => {
  const { from, to } = req.query;
  if (!from || !to) {
    return res.status(400).json({ ok: false, message: "from and to are required" });
  }
  const logs = await HabitLog.find({
    user: req.user.email,
    date: { $gte: String(from), $lte: String(to) },
  });
  res.json({ ok: true, data: logs });
});

// PUT /api/habitlogs/:date  { habit_ids: [...] }
// Replaces all tracked habits of that day with the given ones.
router.put("/:date", async (req, res) => {
  const { date } = req.params;
  const ids = Array.isArray(req.body.habit_ids) ? req.body.habit_ids : [];

  // Only accept habits that belong to this user
  const habits = await Habits.find({ _id: { $in: ids }, user: req.user.email });

  await HabitLog.deleteMany({ user: req.user.email, date });
  const logs = await HabitLog.insertMany(
    habits.map((h) => ({
      user: req.user.email,
      date,
      habit_id: String(h._id),
      habit_name: h.name,
    })),
  );
  res.json({ ok: true, data: logs });
});

module.exports = router;
