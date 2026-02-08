const jwt = require('jsonwebtoken');


//verify token middleware
function verifyToken(req,res ,next) {
    const token = req.headers.token;
    if(!token){
        return res.status(401).json({message : 'Access denied. No token provided'});
    }

    try {
        const decoded = jwt.verify(token , process.env.JWT_SECRET);
        req.user = decoded ;
        next();
    } catch (error) {
        res.status(400).json({message : 'Invalid token'});
    }
    
}


//verify authorization middleware

function verifyTokenAndAuthorization(req,res,next){
    verifyToken(req,res,()=>{
        if(req.user.id === req.params.id || req.user.isAdmin){
            next();
        }else{
            res.status(403).json({message : 'You are not allowed to do that , you are not the owner .'});
        }
    });
}

//verify admin middleware

function verifyTokenAndAdmin(req,res,next){
    verifyToken(req,res,()=>{
        if(req.user.isAdmin){
            next();
        }else{
            res.status(403).json({message : 'You are not allowed to do that, you are not the admin .'});
        }
    });
}


module.exports = {
    verifyToken,
    verifyTokenAndAuthorization,
    verifyTokenAndAdmin
}; 