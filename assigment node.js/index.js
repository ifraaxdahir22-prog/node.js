const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');

async function run() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db('schoolDB');
        const Students = db.collection('Students');

        const insertOneResult = await Students.insertOne({
            name: "Hamdi",
            age: 19,
            department: "Graphic Design"
        });
        console.log('Inserted one document with _id:', insertOneResult.insertedId);

        const insertManyResult = await Students.insertMany([
            { name: "Mohamed", age: 21, department: "Software Engineering" },
            { name: "Ayaan", age: 20, department: "Information Systems" },
            { name: "Khalid", age: 22, department: "Database Management" }
        ]);
        console.log('Inserted many documents:', insertManyResult.insertedCount);

        const allStudents = await Students.find({}).toArray();
        console.log('\nAll Students:', allStudents);

        const oneStudent = await Students.findOne({ name: "Ayaan" });
        console.log('\nFind One:', oneStudent);

        const manyStudents = await Students.find({ department: "Software Engineering" }).toArray();
        console.log('\nFind Many:', manyStudents);

        const updateOneResult = await Students.updateOne(
            { name: "Hamdi" },
            { $set: { age: 20 } }
        );
        console.log('\nUpdated One:', updateOneResult.modifiedCount);

        const updateManyResult = await Students.updateMany(
            { department: "Information Systems" },
            { $set: { department: "IT Management" } }
        );
        console.log('Updated Many:', updateManyResult.modifiedCount);

        const deleteOneResult = await Students.deleteOne({ name: "Khalid" });
        console.log('\nDeleted One:', deleteOneResult.deletedCount);

        const deleteManyResult = await Students.deleteMany({ age: { $gt: 20 } });
        console.log('Deleted Many:', deleteManyResult.deletedCount);

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.close();
        console.log('\nConnection Closed');
    }
}

run();