const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

// Set up storage engine
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../images'));
    },
    filename: function (req, file, cb) {
        cb(null,new Date().toISOString().replace(/:/g, '-') + file.originalname);
    
    }
})

const upload = multer({storage});


router.post('/',upload.single('image'), (req, res) => {
     console.log(req.file); // 👈 ADD THIS

    if (!req.file) {
        return res.status(400).json({ message: 'No file received' });
    }

    res.status(200).json({
        message: 'File uploaded successfully',
      
    });
});

module.exports = router;