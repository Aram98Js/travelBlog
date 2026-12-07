import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
dotenv.config();

const MigrateDatabase = async () => {
    try {
        // Միացում տեղային MongoDB-ին
        const localDB = await mongoose.createConnection(
            "mongodb://localhost:27017/database"
        ).asPromise();

        console.log("Local MongoDB connected");

        // Միացում MongoDB Atlas-ին
        const atlasDB = await mongoose.createConnection(
            process.env.MONGOOSE_URI
        ).asPromise();

        console.log("Atlas MongoDB connected");
if (atlasDB.name !== "database") {
    throw new Error("Incorrect Atlas database name!");
}
        // Այստեղ շարունակելու ենք collections-ների տեղափոխումը
        const collections = await localDB.db.listCollections().toArray();

for (const collectionInfo of collections) {
    const collectionName = collectionInfo.name;

    const localCollection = localDB.db.collection(collectionName);
    const atlasCollection = atlasDB.db.collection(collectionName);

    const documents = await localCollection.find({}).toArray();

    const atlasCount = await atlasCollection.countDocuments();

    if (atlasCount > 0) {
        throw new Error(
            `Atlas collection "${collectionName}" is not empty`
        );
    }

    if (documents.length > 0) {
        await atlasCollection.insertMany(documents);
    }

    console.log(
        `${collectionName}: ${documents.length} documents migrated`
    );
}

        await localDB.close();
        await atlasDB.close();

        console.log("Connections closed");

    } catch (error) {
        console.error("Migration error:", error);
    }
};

MigrateDatabase();