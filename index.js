const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

async function main() {
    try {
        // Connect to MongoDB
        await client.connect();
        console.log("Connected to MongoDB");

        // Select database and collection
        const db = client.db("college");
        const students = db.collection("students");

        // ---------------- CREATE ----------------
        await students.insertOne({
            name: "John",
            age: 20,
            course: "Computer Science"
        });

        console.log("Student inserted");

        // ---------------- READ ----------------
        const student = await students.findOne({
            name: "John"
        });

        console.log("Student:", student);

        // ---------------- UPDATE ----------------
        await students.updateOne(
            { name: "John" },
            { $set: { age: 21 } }
        );

        console.log("Student updated");

        // ---------------- DELETE ----------------
        await students.deleteOne({
            name: "John"
        });

        console.log("Student deleted");

    } catch (error) {
        console.error("Error:", error);
    } finally {
        // Close MongoDB connection
        await client.close();
        console.log("Connection closed");
    }
}

main();