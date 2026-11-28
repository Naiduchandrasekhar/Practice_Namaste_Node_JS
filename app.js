import { connectToDatabase } from "./database.js";

async function main() {
    try {
        const client = await connectToDatabase();
        console.log("Application connected to MongoDB!");

        await client.close();
        console.log("Database connection closed.");
    } catch (error) {
        console.error("Connection failed:", error.message);
    }
}

main();