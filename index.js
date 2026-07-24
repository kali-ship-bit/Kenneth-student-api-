const express = require("express");

const app = express();

app.use(express.json());

let students = [
    {
        id: 1,
        name: "Kenneth",
        age: 21
    },
    {
        id: 2,
        name: "Mary",
        age: 19
    },
    {
        id: 3,
        name: "John",
        age: 22
    },
    {
        id: 4,
        name: "Sarah",
        age: 20
    },
    {
        id:5,
        name:"Henry",
        Age:35
    },
];
app.post("/students", (req, res) => {
    const student = req.body;

    students.push(student);

    res.json({
        message: "Student added successfully",
        student: student
    });
});
app.get("/students", (req, res) => {
    res.json(students);
});
app.get("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.json({
            message: "Student not found"
        });
    }


    res.json(student);
});
app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.age = req.body.age;

    res.json({
        message: "Student updated successfully",
        student: student
    });
});
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(student => student.id === id);

    if (index === -1) {
        return res.json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted successfully"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log("Server is running on port 3000");
});


