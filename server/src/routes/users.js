const express = require("express");
const router = express.Router();
const { memoryDb } = require("../data");

// helper to get db
const getDb = (req) => (req.db && req.db.memoryDb) || memoryDb;

// list users
router.get("/", (req, res) => {
  const ctx = req.db || { models: null, memoryDb };
  if (ctx.models && ctx.models.User) {
    ctx.models.User.find()
      .lean()
      .then((list) =>
        res.json(
          list.map((u) => ({
            id: u._id,
            name: u.name,
            email: u.email,
            role: u.role,
            active: u.active,
          }))
        )
      )
      .catch(() => res.json(ctx.memoryDb.users));
  } else {
    res.json(getDb(req).users);
  }
});

// update profile (patch current user)
router.patch("/me", (req, res) => {
  const db = getDb(req);
  const patch = req.body;
  Object.assign(db.currentUser, patch);
  const idx = db.users.findIndex((u) => u.id === db.currentUser.id);
  if (idx >= 0) db.users[idx] = { ...db.users[idx], ...patch };
  // log history
  if (db.history)
    db.history.push({
      id: Date.now(),
      type: "user",
      actorId: db.currentUser.id,
      actorName: db.currentUser.name,
      message: `Updated profile`,
      meta: { patch },
      date: new Date().toISOString(),
    });
  res.json(db.currentUser);
});

// admin: reset password (mark flag)
router.post("/:id/reset-password", (req, res) => {
  const db = getDb(req);
  const id = Number(req.params.id);
  const u = db.users.find((x) => x.id === id);
  if (!u) return res.status(404).json({ error: "User not found" });
  u.resetRequested = true;
  if (db.history)
    db.history.push({
      id: Date.now(),
      type: "user",
      actorId: 1,
      actorName: "Admin",
      message: `Requested password reset for ${u.name}`,
      meta: { userId: id },
      date: new Date().toISOString(),
    });
  res.json({ ok: true });
});

// deactivate
router.post("/:id/deactivate", (req, res) => {
  const db = getDb(req);
  const id = Number(req.params.id);
  const u = db.users.find((x) => x.id === id);
  if (!u) return res.status(404).json({ error: "User not found" });
  u.active = false;
  if (db.history)
    db.history.push({
      id: Date.now(),
      type: "user",
      actorId: 1,
      actorName: "Admin",
      message: `Deactivated ${u.name}`,
      meta: { userId: id },
      date: new Date().toISOString(),
    });
  res.json({ ok: true });
});

// delete
router.delete("/:id", (req, res) => {
  const db = getDb(req);
  const id = Number(req.params.id);
  const idx = db.users.findIndex((x) => x.id === id);
  if (idx === -1) return res.status(404).json({ error: "User not found" });
  db.users.splice(idx, 1);
  if (db.history)
    db.history.push({
      id: Date.now(),
      type: "user",
      actorId: 1,
      actorName: "Admin",
      message: `Deleted user ${id}`,
      meta: { userId: id },
      date: new Date().toISOString(),
    });
  res.json({ ok: true });
});

// assign role
router.post("/:id/role", (req, res) => {
  const ctx = req.db || { models: null, memoryDb };
  const id = req.params.id;
  const { role } = req.body;
  if (ctx.models && ctx.models.User) {
    ctx.models.User.findByIdAndUpdate(id, { role }, { new: true })
      .then(() => res.json({ ok: true }))
      .catch(() => res.status(500).json({ error: "failed" }));
  } else {
    const db = getDb(req);
    const nid = Number(id);
    const u = db.users.find((x) => x.id === nid);
    if (!u) return res.status(404).json({ error: "User not found" });
    u.role = role;
    if (db.history)
      db.history.push({
        id: Date.now(),
        type: "user",
        actorId: 1,
        actorName: "Admin",
        message: `Changed role for ${u.name} to ${role}`,
        meta: { userId: id, role },
        date: new Date().toISOString(),
      });
    res.json({ ok: true });
  }
});

module.exports = router;
