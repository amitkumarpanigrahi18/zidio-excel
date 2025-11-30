const express = require("express");
const router = express.Router();
const { db: memoryDb } = require("../data");

const getDb = (req) => (req.db && req.db.memoryDb) || memoryDb;

// GET /api/history?type=upload&actor=1&page=1&limit=20
router.get("/", (req, res) => {
  const { type, actor, page = 1, limit = 50, q } = req.query;
  const list = getDb(req).history.slice().reverse(); // newest first

  let filtered = list;
  if (type) filtered = filtered.filter((h) => h.type === type);
  if (actor)
    filtered = filtered.filter((h) => String(h.actorId) === String(actor));
  if (q)
    filtered = filtered.filter((h) =>
      (h.message || "").toLowerCase().includes(String(q).toLowerCase())
    );

  const p = Math.max(1, Number(page));
  const l = Math.max(1, Number(limit));
  const start = (p - 1) * l;
  const pageItems = filtered.slice(start, start + l);
  res.json({ total: filtered.length, page: p, limit: l, items: pageItems });
});

router.post("/clear", (req, res) => {
  const db = getDb(req);
  db.history.length = 0;
  res.json({ ok: true });
});

module.exports = router;
