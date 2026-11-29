import mongoose from 'mongoose';

const mongoURI = 'mongodb+srv://naiduchandrasekhar10_db_user:BwjtkSkxfRAfPJXh@cluster0.oilrgsa.mongodb.net/';

const connectDB = async () => {
  try {
    await mongoose.connect(mongoURI);

    console.log('Connected to MongoDB Atlas');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    throw error;
  }
}

connectDB();