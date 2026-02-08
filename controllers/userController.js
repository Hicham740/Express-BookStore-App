const joi = require('joi');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const {User ,validateUpdatedUser }= require('../models/User');



/*
*  @desc Update user
*  @route /api/user/:id 
*  @methode PUT
*  @access  Private
*/
  
const updateUser = asyncHandler(
   async (req ,res)=>{

      
        const {error} = validateUpdatedUser(req.body);
        if(error){
            return res.status(400).json({message: error.details[0].message});
        }


        if(req.body.password){
            const salt = await bcrypt.genSalt(10) ;
            req.body.password = await bcrypt.hash(req.body.password ,salt );
        }
        
        let updatedUser = await User.findByIdAndUpdate(req.params.id , {
            $set:{
                email : req.body.email,
                username : req.body.username,
                password : req.body.password,
            }
        }, {new : true}).select('-password' );
        res.status(200).json(updatedUser);
        });


 /*
*  @desc Get all user
*  @route /api/user
*  @methode Get
*  @access  Private (Admin only)
*/

const GetAllUsers = asyncHandler(
    async (req ,res)=>{
        const users = await User.find().select('-password');
        res.status(200).json(users);
    }
);

/*
*  @desc Get user by id 
*  @route /api/user/:id 
*  @methode Get
*  @access  Private (Admin only & user himself)
*/

const GetUserById = asyncHandler(
    async (req ,res)=>{
        const user = await User.findById(req.params.id).select('-password');
        if(!user){
            return res.status(404).json({message : "User not found"});
        }
        res.status(200).json(user);
    }
);


/*
*  @desc delete user by id
*  @route /api/user/:id 
*  @methode Delete
*  @access  Private (Admin only & user himself)
*/

 const DeleteUserById = asyncHandler(
    async (req ,res)=>{

        const user = await User.findById(req.params.id).select('-password');
        
        if(!user){
            return res.status(404).json({message : "User not found"});
        }   

        await User.findByIdAndDelete(req.params.id);
        res.status(200).json({message : "User deleted successfully"});

    }

);

module.exports= {
    updateUser,
    GetAllUsers,
    GetUserById,
    DeleteUserById
};