const joi = require('joi');
const asyncHandler = require('express-async-handler');
const { Author  , validateCreateAuthor , validateUpdateAuthor} = require("../models/Authors");


// get all authors

const getAllAuthors = asyncHandler(
     async (req ,res) =>{
        const authorList = await Author.find().sort({name : 1}) ;
        res.status(200).json(authorList); 
    }
);

// get author by id

const getAuthorById = asyncHandler(
    async (req ,res) =>{
    
    try {
        const author = await Author.findById(req.params.id);
        if (author) {
        res.status(200).json(author);  
        } else {
        res.status(404).json({message:'author not found'});  
        }
    } catch (error) {
        console.log(error)
        res.status(500).json(" error whene getting one authors ")
    }
   
    
});

// create author

const createAuthor = asyncHandler(
    async (req ,res) =>{
   
    const { error } = validateCreateAuthor(req.body);

    if (error) {
        return res.status(400).json(error.details[0].message);
    }


    //console.log('hello');
      
    const newAuthor = new Author({
        ...req.body
    });
    const result = await newAuthor.save();

    res.status(201).json(result);
    // console.log(authors);  
    
    
});

// update author

const updateAuthor = asyncHandler(
    async (req,res)=>{

    const { error } = validateUpdateAuthor(req.body) ;

    if (error) {
        return res.status(400).json(error.details[0].message);
    }

     const author  = await Author.findByIdAndUpdate(req.params.id ,{
        $set:{
            ...req.body
        }

        },{
            new:true 
        }

    )
    res.status(200).json( author)
  
});

// delete author

const deleteAuthor =  asyncHandler(
    async (req,res)=>{
    const author = await Author.findById(req.params.id);

  
     if (author) {
        await Author.findByIdAndDelete(req.params.id);
        return res.status(200).json("author has been deleted ");
    } else {
        return res.status(400).json("there is no author with the correspending id ");
    }
});

module.exports = {
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
}
