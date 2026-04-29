const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {

    const token = req.headers.authorization

    if(!token){
        return res.json({message : 'no token'})
    }
    try{
        const decoded = jwt.verify(token, "secretkey")
        req.user = decoded
        next()
    }
    catch(err){
        res.json({message : "invalid token"})
    }
}

//admin only

const isAdmin = (req,res,next) => {
    if(req.user.role !== "admin"){
        return res.json({message : "Access denied (admin only"})
    }
    next();

}

module.exports= {verifyToken, isAdmin};
