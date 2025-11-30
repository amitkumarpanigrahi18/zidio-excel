const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
require("dotenv").config();

const dbWrapper = require("./src/db");

const authRoutes = require("./src/routes/auth");
const usersRoutes = require("./src/routes/users");
const uploadsRoutes = require("./src/routes/uploads");
const settingsRoutes = require("./src/routes/settings");

const app = express();
const upload = multer({ dest: path.join(__dirname, "uploads/") });

app.use(cors());
app.use(express.json());

// Attempt to connect to MongoDB. If successful, models will be available; otherwise fall back to memory DB.
dbWrapper
  .connect()
  .then(() => {
    const models = dbWrapper.initModels();
    // attach db context to requests
    app.use((req, res, next) => {
      req.db = { models, memoryDb: dbWrapper.memoryDb };
      next();
    });

    app.use("/api/auth", authRoutes);
    app.use("/api/users", usersRoutes);
    app.use("/api/uploads", uploadsRoutes(upload));
    app.use("/api/settings", settingsRoutes);
    const historyRoutes = require("./src/routes/history");
    app.use("/api/history", historyRoutes);

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  })
  .catch((err) => {
    // If connect throws, still attach memory DB and start server
    app.use((req, res, next) => {
      req.db = { models: null, memoryDb: dbWrapper.memoryDb };
      next();
    });

    app.use("/api/auth", authRoutes);
    app.use("/api/users", usersRoutes);
    app.use("/api/uploads", uploadsRoutes(upload));
    app.use("/api/settings", settingsRoutes);
    const historyRoutes = require("./src/routes/history");
    app.use("/api/history", historyRoutes);

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () =>
      console.log(`Server listening on ${PORT} (memory DB)`)
    );
  });
