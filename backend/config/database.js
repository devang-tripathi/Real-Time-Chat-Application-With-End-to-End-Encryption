import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/e2ee-chat';
    console.log('Attempting to connect to MongoDB...');
    console.log('MongoDB URI:', mongoURI.replace(/\/\/(.*):(.*)@/, '//***:***@')); // Hide credentials in logs
    
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
    });
    
    console.log(`✅ MongoDB Connected Successfully!`);
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error('\nTroubleshooting tips:');
    console.error('1. Make sure MongoDB service is running: Get-Service -Name MongoDB');
    console.error('2. Check if MongoDB is listening on port 27017');
    console.error('3. Verify MONGODB_URI in .env file');
    console.error('4. Check MongoDB logs for errors\n');
    process.exit(1);
  }
};

export default connectDB;

