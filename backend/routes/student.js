const express = require("express");
const router = express.Router();
const Student = require('../models/Student');

//Get all students
router.get("/", async (req, res) => { 
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        res.json(students);
    } catch (err) {
        res.status(500).send("Server Error");
    }
});
//Create  Student
router.post("/", async (req, res) => {
    try {
        const student = new Student(req.body);
            await student.save();
            res.json(student);
        } catch (err) {
            res.status(500).send("Server Error"); 
        } 
        });
        //update student
        router.put("/:id", async (req, res) => {
            try {
                const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
                res.json(student);
            } catch (err) {
                res.status(500).send("Server Error");
            }   
        });
        //delete student
        router.delete("/:id", async (req, res) => {
            try {
                await Student.findByIdAndDelete(req.params.id);
                res.json({ msg: "Student deleted" });
            } catch (err) {
                res.status(500).send("Server Error");
            }
        });

        module.exports=router;