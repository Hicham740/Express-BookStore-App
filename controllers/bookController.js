const asyncHandler = require('express-async-handler');
const { Book ,validateCreateBook ,validateUpdateBook } = require("../models/Book");


// ------------------- GET ALL BOOKS -------------------

const getAllBooks = asyncHandler(async (req, res) => {
    const bookList = await Book.find().populate('author',["_id", "name"]);
    res.status(200).json(bookList);
});

// ------------------- GET BOOK BY ID -------------------

const getBookById =  asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id).populate('author');
    if (book) {
        res.status(200).json(book);
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
});

//Create a Book

 const createBook =  asyncHandler(async (req, res) => {
    const { error } = validateCreateBook(req.body);
    if (error) {
        return res.status(400).json(error.details[0].message);
    }

    const newBook = new Book({
        ...req.body
        // title: req.body.title,
        // author: req.body.author
    });

    const result = await newBook.save();
    res.status(201).json(result);
});

//Update a Book

const updateBook = asyncHandler(async (req, res) => {
    const { error } = validateUpdateBook(req.body);
    if (error) {
        return res.status(400).json(error.details[0].message);
    }

    const bk = await Book.findByIdAndUpdate(
        req.params.id,
        { $set: { ...req.body } },
        { new: true }
    );

    if (bk) {
        res.status(200).json("Book has been updated.");
    } else {
        res.status(404).json("No book found with the corresponding id.");
    }
});


//Delete a Book

const deleteBook = asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id);

    // ❌ you used `if (bk)` instead of `if (book)`
    if (book) {
        await Book.findByIdAndDelete(req.params.id);
        res.status(200).json("Book has been deleted.");
    } else {
        res.status(404).json("No book found with the corresponding id.");
    }
});

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};

