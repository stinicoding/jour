const router = require("express").Router();
const Habits = require("../models/Habits.js");
const HabitLog = require("../models/HabitLog.js");

// GET /api/habits
router.get("/", async (req, res) => {
  const habits = await Habits.find({ user: req.user.email });
  res.json({
    ok: true,
    good: habits.filter((h) => h.typeofhabit === "good"),
    bad: habits.filter((h) => h.typeofhabit === "bad"),
  });
});

// POST /api/habits  { name, typeofhabit, color }
router.post("/", async (req, res) => {
  const { name, typeofhabit, color } = req.body;
  const habit = await Habits.create({
    name,
    typeofhabit,
    color,
    user: req.user.email,
  });
  res.status(201).json({ ok: true, data: habit });
});

// PATCH /api/habits/:id  { color }
router.patch("/:id", async (req, res) => {
  const habit = await Habits.findOneAndUpdate(
    { _id: req.params.id, user: req.user.email },
    { color: req.body.color },
    { new: true, runValidators: true },
  );
  if (!habit) return res.status(404).json({ ok: false, message: "Habit not found" });
  res.json({ ok: true, data: habit });
});

// DELETE /api/habits/:id  (also removes the habit's log entries)
router.delete("/:id", async (req, res) => {
  const habit = await Habits.findOneAndDelete({
    _id: req.params.id,
    user: req.user.email,
  });
  if (!habit) return res.status(404).json({ ok: false, message: "Habit not found" });
  await HabitLog.deleteMany({ habit_id: req.params.id, user: req.user.email });
  res.json({ ok: true, data: habit });
});

module.exports = router;
