const express = require('express');
const joi = require('joi');
require('dotenv').config();
const {notFound , errorHandler} = require('./middleWares/errors');
const {connectToDB} = require('./config/db');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');




connectToDB();


const app =  express();

//static folder for images

app.use(express.static(path.join(__dirname, 'images')));

app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.use(helmet());

//CORS policy
app.use(cors());

//set view engine

app.set("view engine" , "ejs");

//set views folder

app.set('views', 'views');

const PORT = process.env.PORT || 5000;

app.use('/api/books', require('./routes/books'));
app.use('/api/authors',require('./routes/authors'));
app.use('/api/auth',require('./routes/auth'));
app.use('/api/user',require('./routes/user'));
app.use('/password',require('./routes/password'));
app.use('/api/upload',require('./routes/upload'));


app.use(notFound);
app.use(errorHandler);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
