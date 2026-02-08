const { Book } = require('./models/Book');
const { books } = require('./data');
const { connectToDB } = require('./config/db');
require('dotenv').config();


//connect to DB
connectToDB();

//import books
async function importBooks() {
    try {
        await Book.insertMany(books);
        console.log('Data Imported Successfully');
        process.exit();
    }catch (error) {
        console.log('Error with data importation', error);
        process.exit(1);
    }
}

//remove books
async function removeBooks() {
    try {
        await Book.deleteMany();
        console.log('Data Deleted Successfully');
        process.exit();
    }catch (error) {
        console.log('Error with data deletion', error);
        process.exit(1);
    }
}

if (process.argv[2] === '-import') {
    importBooks();
} else if (process.argv[2] === '-remove') {
    removeBooks();
}
