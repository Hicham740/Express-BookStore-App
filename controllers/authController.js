const joi = require('joi');
const bcrypt = require('bcryptjs');
const asyncHandler = require('express-async-handler');
const {User ,validateRegisterUser ,validateloggingUser}= require('../models/User')


/*
*  @desc Register new user
*  @route /api/auth/user
*  @methode POST
*  @access  Public
*/

const register = asyncHandler(async (req, res) => {
    const {error} = validateRegisterUser(req.body);
    if(error){
        return res.status(400).json({message: error.details[0].message});
    }

    let user = await User.findOne({email: req.body.email});
    if(user){
        return res.status(400).json({message: 'User already registered'});
    }

    const salt = await bcrypt.genSalt(10) ;

    req.body.password = await bcrypt.hash(req.body.password ,salt );

    user = new User ({
       email : req.body.email,
       username : req.body.username, 
       password : req.body.password, 
 
    })

    const result = await user.save();


    token = user.generateToken();
    const {password , ...other } = user._doc ;

    res.status(201).json({message: 'User registered successfully', user: {...other , token }});  
});

 /*
*  @desc    login user
*  @route   /api/auth/user
*  @methode POST
*  @access  Public
*/

const login = asyncHandler( async (req ,res)=>{

      const {error} = validateloggingUser(req.body);

      if(error){
          return res.status(400).json({message: error.details[0].message});
      }

      let user = await User.findOne({email: req.body.email});
      if(!user){
          return res.status(400).json({message: 'User hasn\'t registered yet .'});
      }

      const passwordValid = await bcrypt.compare(req.body.password , user.password) ;

      if(!passwordValid){
          return res.status(400).json({message: 'Invalid email or password'});
      }

      token = user.generateToken();
      const {password , ...other } = user._doc ;

      res.status(201).json({message: 'User logged in successfully', user: {...other , token }});
    } 
 );

module.exports = { register , login };

