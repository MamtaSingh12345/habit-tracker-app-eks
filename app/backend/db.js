const mongoose = require("mongoose");

module.exports = async () => {
  try {
    const uri = process.env.MONGO_CONN_STR;

    if (!uri) {
      console.error("❌ MONGO_CONN_STR is not set");
      process.exit(1);
    }

    await mongoose.connect(uri);

    console.log("✅ Connected to MongoDB Atlas");
  } catch (error) {
    console.error("❌ Could not connect to database:", error);
    process.exit(1);
  }
};
