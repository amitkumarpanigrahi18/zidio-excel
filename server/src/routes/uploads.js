const express = require("express");

module.exports = function (upload) {
  const router = express.Router();
  const { memoryDb } = require("../data");

  const getDb = (req) => (req.db && req.db.memoryDb) || memoryDb;

  // list recent uploads
  router.get("/", (req, res) => res.json(getDb(req).uploads));

  // upload file (multipart)
  router.post("/", upload.single("file"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file" });
    const name = req.file.originalname || req.file.filename;
    const entry = {
      id: Date.now(),
      name,
      date: new Date().toISOString().slice(0, 10),
      charts: 0,
    };
    const ctx = req.db || { models: null, memoryDb };
    if (ctx.models && ctx.models.Upload) {
      // persist to mongo
      ctx.models.Upload.create({
        name: entry.name,
        date: entry.date,
        charts: entry.charts,
      })
        .then((doc) => {
          const out = {
            id: doc._id,
            name: doc.name,
            date: doc.date,
            charts: doc.charts,
          };
          // log history in mongo if a History model exists
          if (ctx.models.History) {
            ctx.models.History.create({
              type: "upload",
              actorId: 1,
              actorName: "System",
              message: `Uploaded ${out.name}`,
              meta: { uploadId: out.id },
              date: new Date().toISOString(),
            }).catch(() => {});
          } else if (ctx.memoryDb && ctx.memoryDb.history) {
            ctx.memoryDb.history.push({
              id: Date.now(),
              type: "upload",
              actorId: 1,
              actorName: "System",
              message: `Uploaded ${out.name}`,
              meta: { uploadId: out.id },
              date: new Date().toISOString(),
            });
          }
          res.json({ ok: true, upload: out });
        })
        .catch(() => {
          // fallback
          const db = getDb(req);
          db.uploads.unshift(entry);
          res.json({ ok: true, upload: entry });
        });
      return;
    } else {
      const db = getDb(req);
      db.uploads.unshift(entry);
      if (db.history)
        db.history.push({
          id: Date.now(),
          type: "upload",
          actorId: 1,
          actorName: "System",
          message: `Uploaded ${entry.name}`,
          meta: { uploadId: entry.id },
          date: new Date().toISOString(),
        });
    }
    // simulate some processing
    setTimeout(() => {
      entry.charts = Math.floor(Math.random() * 5) + 1;
    }, 500);
    res.json({ ok: true, upload: entry });
  });

  // preview/download (mock)
  router.get("/:id", (req, res) => {
    const ctx = req.db || { models: null, memoryDb };
    if (ctx.models && ctx.models.Upload) {
      ctx.models.Upload.findById(req.params.id)
        .lean()
        .then((doc) => {
          if (!doc) return res.status(404).json({ error: "Not found" });
          res.json({
            id: doc._id,
            name: doc.name,
            date: doc.date,
            charts: doc.charts,
          });
        })
        .catch(() => res.status(404).json({ error: "Not found" }));
    } else {
      const id = Number(req.params.id);
      const u = getDb(req).uploads.find((x) => x.id === id);
      if (!u) return res.status(404).json({ error: "Not found" });
      res.json(u);
    }
  });

  return router;
};
