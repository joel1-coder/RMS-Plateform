const mongoose = require('mongoose');

/**
 * Connects Mongoose to MongoDB using the host machine's configured resolver.
 * @param {string} mongoUri MongoDB connection string.
 * @returns {Promise<typeof mongoose>}
 */
async function connectDB(mongoUri = process.env.MONGO_URI) {
  if (!mongoUri) {
    throw new Error('MONGO_URI is required');
  }

  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS: 15000,
  });
  return mongoose;
}

module.exports = { connectDB };
