const Course=require("../models/Course");

const createCourse=async(req,res)=>{
    try{
        const{title,description,content}=req.body;
        const course=await Course.create({title,description,content});
        res.status(201).json({message:"Course created successfully",course});
    }catch(err){
        res.status(500).json({message:"Server error",error:err.message});
    }
};

const getCourses=async(req,res)=>{
    try{
        const courses=await Course.find();
        res.json({courses});
    }
    catch(err){
        res.status(500).json({message:"Server error",error:err.message});
    }
};
module.exports={createCourse,getCourses}; 