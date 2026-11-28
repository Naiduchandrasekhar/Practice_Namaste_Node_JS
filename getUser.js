
import "dotenv/config";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);

async function getUser() {
    try {
        await client.connect();

        const database = client.db("userDB");
        const users = database.collection("users");

        // Select one user
        const user = await users.findOne({
            name: "Chandra"
        });

        console.log("User details:", user);

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await client.close();
    }
}

getUser();
