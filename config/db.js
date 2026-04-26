// const mongoose = require('mongoose');

// const connectDB = async () => {
//   try {
//     if (mongoose.connection.readyState >= 1) {
//       return mongoose.connection;
//     }

//     const conn = await mongoose.connect(process.env.MONGO_URI);
//     console.log(`MongoDB Connected: ${conn.connection.host}`);
//     return conn.connection;
//   } catch (error) {
//     console.error(`Error: ${error.message}`);
//     throw error;
//   }
// };

// module.exports = connectDB;
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri =
      'mongodb+srv://hussainaksa29_db_user:S5s5c9oPdDeYlwO0@inventoryprocluster.uuquarz.mongodb.net/?appName=InventoryProCluster';

    // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
    if (mongoose.connection.readyState === 1) {
      console.log('MongoDB already connected');
      return mongoose.connection;
    }

    if (mongoose.connection.readyState === 2) {
      console.log('MongoDB is connecting...');
      return;
    }

    console.log('Connecting to MongoDB...');

    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
    });

    console.log('SUCCESS: Connected to MongoDB');
    console.log(`Host: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);

    return conn.connection;
  } catch (error) {
    console.error('FAILED to connect MongoDB:', error.message);

    // Optional: more debug info
    if (error.reason) {
      console.error('Reason:', error.reason);
    }

    process.exit(1); // remove this if you don't want app to crash
  }
};

module.exports = connectDB;
