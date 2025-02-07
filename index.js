const bodyParser = require('body-parser');
const { error } = require('console');
const express=require('express');

const app =express();

const coursesRouters=require('./routes/courses.route');
app.use(express.json());

app.use('/api/courses',coursesRouters);


app.listen(4000,()=>{
   console.log('listining on port :4000'); 
});

