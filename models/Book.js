const mongoose = require('mongoose');
const joi = require('joi');

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: true }
}, { timestamps: true });
const Book = mongoose.model('Book', bookSchema);

function validateCreateBook(obj) {
    const schema = joi.object({
        title: joi.string().min(3).required(),  
            author: joi.string().min(3).required()
    });
    return schema.validate(obj);
}
function validateUpdateBook(obj) {
    const schema = joi.object({
        title: joi.string().min(3), 
        author: joi.string().min(3)
    });
    return schema.validate(obj);
}

module.exports = { Book, validateCreateBook, validateUpdateBook  };