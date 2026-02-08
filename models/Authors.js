const { string, required } = require('joi');
const mongoose = require('mongoose');


const AuthorSchema = new mongoose.Schema({
    name:{
        type: String,
        required : true ,
        minlength: 3 ,
        maxlength: 100 ,
        trim: true 
    },
    nationality:{
        type: String,
        required : true ,
        minlength: 3 ,
        maxlength: 50 ,
        trim: true 
    },
    gender:{
        type: String,
        required : true ,
        minlength: 3 ,
        maxlength: 10 ,
        trim: true 
    }    
},{
    timestamps:true ,
})

const Author = mongoose.model("Author", AuthorSchema);


function validateCreateAuthor (obj){

    const schema = joi.object({
        name: joi.string().min(3).required(),  
        nationality: joi.string().min(3).required(),
        gender : joi.string().min(3).required()
    });

    return schema.validate(obj);
}

function validateUpdateAuthor(obj){

    const schema = joi.object({
        name: joi.string().min(3),  
        nationality: joi.string().min(3),
        gender : joi.string().min(3)
    });

    return schema.validate(obj);
}


module.exports = {Author 
    , validateCreateAuthor
    , validateUpdateAuthor
};