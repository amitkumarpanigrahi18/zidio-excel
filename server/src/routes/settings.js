const express = require("express");
const router = express.Router();
const { memoryDb } = require("../data");

const getDb = (req) => (req.db && req.db.memoryDb) || memoryDb;

router.get("/", (req, res) => res.json(getDb(req).settings));

router.post("/toggle-ai", (req, res) => {
  const db = getDb(req);
  db.settings.aiEnabled = !db.settings.aiEnabled;
  if (db.history)
    db.history.push({
      id: Date.now(),
      type: "settings",
      actorId: 1,
      actorName: "Admin",
      message: `Toggled AI ${db.settings.aiEnabled ? "ON" : "OFF"}`,
      meta: { aiEnabled: db.settings.aiEnabled },
      date: new Date().toISOString(),
    });
  res.json({ aiEnabled: db.settings.aiEnabled });
});

router.post("/theme", (req, res) => {
  const db = getDb(req);
  const { theme } = req.body;
  if (theme) db.settings.theme = theme;
  res.json(db.settings);
});

module.exports = router;
