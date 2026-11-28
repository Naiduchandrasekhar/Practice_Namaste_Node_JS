
import "dotenv/config";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
    throw new Error("MONGODB_URI is missing in .env file");
}

const client = new MongoClient(uri);

export async function connectToDatabase() {
    try {
        await client.connect();

        console.log("Connected to MongoDB Atlas");

        return client;
    } catch (error) {
        console.error("Error connecting to MongoDB:", error.message);
        throw error;
    }
}

export async function disconnectFromDatabase() {
    try {
        await client.close();

        console.log("Disconnected from MongoDB");
    } catch (error) {
        console.error("Error disconnecting from MongoDB:", error.message);
        throw error;
    }
}
