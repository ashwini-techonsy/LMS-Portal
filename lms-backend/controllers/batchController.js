const Batch = require("../models/Batch");
const User = require("../models/User");
const Course = require("../models/Course");

const createBatch = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).json({ message: "Batch name is required" });
        const batch = await Batch.create({ name });
        res.status(201).json({ message: "Batch created successfully", batch });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
}

const getBatches = async (req, res) => {
    try {
        const batches = await Batch.find().populate('courses').populate('students', 'name email');
        res.json({ batches });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};


const getBatch = async (req, res) => {
    try {
        const batch = await Batch.findById(req.params.id).populate('students', 'name email').populate('courses');
        if (!batch) return res.status(404).json({ message: "Batch not found" });
        res.json({ batch });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};


const assignStudentToBatch = async (req, res) => {
    try {
        const { batchId } = req.params;
        const { name, email, password } = req.body;
        const batch = await Batch.findById(batchId);
        if (!batch) return res.status(404).json({ message: "Batch not found" });

        // user exists check,assign the batch,otherwise create
        let user = await User.findOne({ email });
        if (!user) {
            user = await User.create({ name, email, password, role: 'user', batch: batch_id });
        } else {
            user.batch = batchId;
            await user.save();
        }
        if (!batch.stduents.includes(user._id)) {
            batch.stduents.push(user._id);
            if (batch.courses && batch.courses.length) {
                batch.courses.forEach(courseId => {
                    if (!user.courses.includes(courseId))
                        user.courses.push(courseId);

                });
                await user.save();
            }
            await batch.save();
        }
        res.json({ message: "Student assigned to batch successfully", user, batch });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};


const assignCourseToBatch = async (req, res) => {
    try {
        const { batchId } = req.params;
        const { courseId } = req.body;
        const batch = await Batch.findById(batchId);
        const course=await Course.findById(courseId);
        if (!batch) return res.status(404).json({ message: "Batch not found" });
        if (!course) return res.status(404).json({ message: "Course not found" });
        
        
        if (!batch.courses.includes(courseId)) {
            batch.courses.push(courseId);   
            await batch.save();
        }   

        await User.updateMany(
            { _id: { $in: batch.stduents },courses: { $ne: courseId } },
            { $push: { courses: courseId } }
        );

        res.json({ message: "Course assigned to batch successfully", batch });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

module.exports = { createBatch, getBatches,assignStudentToBatch,assignCourseToBatch,getBatch};