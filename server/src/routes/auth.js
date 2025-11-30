const express = require("express");
const router = express.Router();
const { db: memoryDb } = require("../data");

// Return current user
router.get("/me", (req, res) => {
  const ctx = req.db || { models: null, memoryDb };
  if (ctx.models && ctx.models.User) {
    // return the first user as current (simple mapping)
    ctx.models.User.findOne()
      .lean()
      .then((u) => {
        if (!u) return res.json(memoryDb.currentUser);
        res.json({
          id: u._id,
          name: u.name,
          email: u.email,
          role: u.role,
          organization: u.organization,
          lastLogin: memoryDb.currentUser.lastLogin,
          stats: memoryDb.currentUser.stats,
        });
      })
      .catch(() => res.json(memoryDb.currentUser));
  } else {
    res.json(memoryDb.currentUser);
  }
});

// Mock login (accepts email)
router.post("/login", (req, res) => {
  const { email } = req.body;
  const ctx = req.db || { models: null, memoryDb };
  if (ctx.models && ctx.models.User) {
    ctx.models.User.findOne({ email })
      .lean()
      .then((u) => {
        if (!u)
          return res.json({ token: "mock-token", user: memoryDb.currentUser });
        return res.json({
          token: "mock-token",
          user: { id: u._id, name: u.name, email: u.email, role: u.role },
        });
      })
      .catch(() =>
        res.json({ token: "mock-token", user: memoryDb.currentUser })
      );
  } else {
    const user =
      ctx.memoryDb.users.find((u) => u.email === email) ||
      ctx.memoryDb.currentUser;
    return res.json({ token: "mock-token", user });
  }
});

module.exports = router;
