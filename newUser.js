import "dotenv/config";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
    throw new Error("MONGODB_URI is missing in .env file");
}

const client = new MongoClient(uri);

async function createNewUser(){
    try {
        await client.connect();
        console.log("Connected to MongoDB Atlas");

        const database = client.db('sample_mflix');

        const users = database.collection('users');

          // User details
        const newUser = {
            name: "Alekhya",
            city: "Visakhapatnam",
            email: "ale@gmail.com"
        };

        const result = await users.insertOne(newUser);
        console.log(`New user created with the following id: ${result.insertedId}`);        
    } catch (error) {
        console.error("Error creating new user:", error.message);
        throw error;
    } finally {
        await client.close();
        console.log("Disconnected from MongoDB");
    }
}

createNewUser().catch(console.error);