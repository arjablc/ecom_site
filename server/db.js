// import mongoose from "mongoose";
// const connectToDatabase = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URL);
//     console.log("Successfully connected to the db");
//   } catch (error) {
//     console.log("Failed to make connection to the db");
//   }
// };
// export default connectToDatabase;
import mongoose from "mongoose";

const connectToDatabase = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/foodDeliveryCommerce');
    console.log("✅ Successfully connected to the database");
  } catch (error) {
    console.error(" Failed to connect to the database:", error.message);
    process.exit(1); // Exit the process if DB connection fails
  }
};

export default connectToDatabase;
