const express = require('express');
const router = express.Router();
const { verifyTokenAndAdmin}= require('../middleWares/verifyToken');
const { getAllBooks , getBookById ,createBook ,updateBook ,deleteBook } = require('../controllers/bookController');

//api/books
router.route('/')
                .get(getAllBooks)
                .post(verifyTokenAndAdmin, createBook);


//api/books/:id 
router.route('/:id')
                .get( getBookById )
                .put(verifyTokenAndAdmin, updateBook)
                .delete(verifyTokenAndAdmin, deleteBook);

// // ------------------- GET ALL BOOKS -------------------

// router.get('/', getAllBooks);

// // ------------------- GET BOOK BY ID -------------------

// router.get('/:id', getBookById );

// // ------------------- CREATE A BOOK -------------------

// router.post('/', verifyTokenAndAdmin, createBook);

// // ------------------- UPDATE A BOOK -------------------

// router.put('/:id', verifyTokenAndAdmin,updateBook);

// // ------------------- DELETE A BOOK -------------------
// router.delete('/:id', verifyTokenAndAdmin,deleteBook);


module.exports = router;
