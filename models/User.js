const { string, required } = require('joi');
const joi = require('joi');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const passwordComplexity = require('joi-password-complexity');


const UserSchema = new mongoose.Schema({
    username:{
        type: String,
        required : true ,
        minlength: 3 ,
        maxlength: 30 ,
        trim: true 
    },  
    email:{
        type: String,
        required : true ,
        minlength: 5 ,
        maxlength: 255 ,
        trim: true ,
        unique: true ,
    },
    password:{
        type: String,
        required : true ,
        minlength: 6 ,
        maxlength: 1024 ,
    } ,
    isAdmin:{
        type: Boolean,
        default: false ,
    }  
},{
    timestamps:true ,
});

// generate token

UserSchema.methods.generateToken = function(){

    return jwt.sign({id : this._id , isAdmin : this.isAdmin } , process.env.JWT_SECRET );

}



//create model

const User = mongoose.model("User", UserSchema)

//validate register user

function validateRegisterUser(obj){
    const  schema = joi.object({
        username: joi.string().min(4).max(40).required(),
        email:joi.string().min((5)).max(255).required().email(),
        password:passwordComplexity().required(),
       
    });
    return schema.validate(obj);
    }

//validate logging user

function validateloggingUser(obj){
    const  schema = joi.object({
        email:joi.string().min((5)).max(255).required().email(),
        password:passwordComplexity().required(),
    });
    return schema.validate(obj);
    }    

//validate updated user
function validateUpdatedUser(obj){
    const  schema = joi.object({
        username: joi.string().min(4).max(40),
        email:joi.string().min((5)).max(255).email(),
        password:passwordComplexity().required(),

    });
    return schema.validate(obj);
    }    

//validate change password
    function validateChangePassword(obj){
    const  schema = joi.object({
        password:passwordComplexity().required(),
    });
    return schema.validate(obj);
    }    


module.exports = {User , 
    validateRegisterUser , 
    validateloggingUser ,
     validateUpdatedUser ,
     validateChangePassword
    };