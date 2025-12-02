const express = require('express');
const router = express.Router();
const auth=require("../middleware/auth");

const {createCourse,getCourses}=require("../controllers/courseController");


router.post('/',auth,async(req,res,next)=>{
    if(req.user.role!=='admin') return res.status(403).json({message:"Access denied"});
    return createCourse(req,res,next);
});

router.get('/',getCourses);

module.exports = router;