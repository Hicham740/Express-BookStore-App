const express = require ('express');
const router = express.Router();
const { verifyToken ,verifyTokenAndAuthorization ,verifyTokenAndAdmin} = require('../middleWares/verifyToken');
const { updateUser ,GetAllUsers ,GetUserById ,DeleteUserById } = require('../controllers/userController');


// /api/user/:id

router.route("/:id").get( verifyTokenAndAuthorization , GetUserById).put( verifyTokenAndAuthorization , updateUser).delete( verifyTokenAndAuthorization , DeleteUserById);

// /api/user

router.get("/", verifyTokenAndAdmin , GetAllUsers);

    
    
        module.exports= router;
