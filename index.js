const express = require('express');
const bodyParser = require('body-parser');
const passport = require('passport');

const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/students');
const courseRoutes = require('./routes/courses');
const registrationRoutes = require('./routes/registrations');
const cors = require('cors');

require('dotenv').config();
require('./config/passport');

const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({extended: false}))
app.use(bodyParser.json());

app.use('/api/auth',authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/registrations', registrationRoutes);
app.get('/',(req,res) => {
    res.send("Student-management-system")
})

app.listen(process.env.PORT, async () => {
    console.log(`Server started at port: ${process.env.PORT}`)
})