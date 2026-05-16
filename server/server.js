const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

const StudentSchema = new mongoose.Schema({
    name: String,
    rollNo: String,
    department: String
});

const Student =
    mongoose.model("Student", StudentSchema);

/*
READ ALL STUDENTS
*/

app.get("/api/students", async (req, res) => {

    const students = await Student.find();

    res.json(students);
});

/*
CREATE STUDENT
*/

app.post("/api/students", async (req, res) => {

    const student =
        new Student(req.body);

    await student.save();

    res.json(student);
});

/*
UPDATE STUDENT
*/

app.put("/api/students/:id", async (req, res) => {

    const updatedStudent =
        await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

    res.json(updatedStudent);
});

/*
DELETE STUDENT
*/

app.delete("/api/students/:id", async (req, res) => {

    await Student.findByIdAndDelete(
        req.params.id
    );

    res.json({
        message: "Student deleted"
    });
});

const PORT = 5000;

app.listen(PORT, "0.0.0.0", () => {

    console.log(
        `Server running on ${PORT}`
    );
});