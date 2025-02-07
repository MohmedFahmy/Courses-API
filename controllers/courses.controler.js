let {courses}=require('../data/courses');

const getAllCourses = (req ,res)=>{
    res.json(courses);
}

const getSingleCourse =(req,res)=>{
   const courseId = +req.params.courseId;
    const course =courses.find((course)=>course.id==courseId);
    if(!course){
        return res.status(404).json({msg :'course not found'});
    }
    res.json(course);
}
const postCourse=(req,res)=>{
    
    if(!req.body.title){return res.status(400).json({error:'title is required'})};

    console.log(req.body)
    if(!req.body.price){return res.status(400).json({error:'invalied price'})};

    courses.push({id:courses.length+1,...req.body});
    res.status(201).json(courses);
}

const pathCourse =(req,res)=>{
    const courseId =+req.params.courseId;
    let course =courses.find((course)=>course.id==courseId);
    if(!course){
        return res.status(404).json({msg :'course not found'});
    }
    course ={...course ,...req.body};
    res.status(200).json(course);
}
const deleteCourse =(req,res)=>{
    const courseId =+req.params.courseId;
    courses =courses.filter((course)=>course.id !=courseId);
    res.json({success:true});
}


module.exports={
    getAllCourses,
    getSingleCourse,
    postCourse,
    pathCourse,
    deleteCourse
};