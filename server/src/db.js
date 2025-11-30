const mongoose = require("mongoose");
const { db: memoryDb } = require("./data");

const MONGO_URL = process.env.MONGO_URL;

const connect = async () => {
  if (!MONGO_URL) return null;
  try {
    await mongoose.connect(MONGO_URL, { dbName: "zidio" });
    console.log("Connected to MongoDB");
    // initialize models and seed from memory DB if needed
    initModels();
    try {
      const User = mongoose.models.User;
      const Upload = mongoose.models.Upload;
      const userCount = await User.countDocuments();
      if (userCount === 0) {
        // seed users
        await User.insertMany(
          memoryDb.users.map((u) => ({
            name: u.name,
            email: u.email,
            role: u.role,
            active: u.active,
            organization: u.organization,
          }))
        );
        console.log("Seeded users into MongoDB");
      }
      const uploadCount = await Upload.countDocuments();
      if (uploadCount === 0) {
        await Upload.insertMany(
          memoryDb.uploads.map((up) => ({
            name: up.name,
            date: up.date,
            charts: up.charts,
          }))
        );
        console.log("Seeded uploads into MongoDB");
      }
    } catch (e) {
      console.warn("Seeding failed, continuing with DB connected:", e.message);
    }
    return mongoose;
  } catch (e) {
    console.warn(
      "MongoDB connection failed, falling back to memory DB",
      e.message
    );
    return null;
  }
};

// Define simple schemas only if connected
const models = {};

const initModels = () => {
  if (!mongoose.connection.readyState) return null;
  if (models.User) return models;

  const userSchema = new mongoose.Schema(
    {
      name: String,
      email: String,
      role: String,
      active: Boolean,
      organization: String,
    },
    { timestamps: true }
  );
  const uploadSchema = new mongoose.Schema(
    { name: String, date: String, charts: Number },
    { timestamps: true }
  );

  const historySchema = new mongoose.Schema(
    {
      type: String,
      actorId: Number,
      actorName: String,
      message: String,
      meta: Object,
      date: String,
    },
    { timestamps: true }
  );

  models.User = mongoose.model("User", userSchema);
  models.Upload = mongoose.model("Upload", uploadSchema);
  models.History = mongoose.model("History", historySchema);
  return models;
};

module.exports = { connect, initModels, models, memoryDb };
