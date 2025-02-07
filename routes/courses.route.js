const express=require('express');
const router =express.Router();
const coursesController=require('../controllers/courses.controler');

router.route('/')
                .get(coursesController.getAllCourses)
                .post(coursesController.postCourse);

router.route('/:courseId')
                .get(coursesController.getSingleCourse)
                .patch(coursesController.pathCourse)
                .delete(coursesController.deleteCourse);






module.exports=router;