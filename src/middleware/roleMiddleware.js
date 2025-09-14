const authorizeRole = (...allowedRoles) =>{
 return (req,res,next)=>{
    console.log(req,"req")
    if(!allowedRoles.includes(req.user.role)){
        return res.status(403).json({message:"Access Denied"})
    }
    next()
 }
}

module.exports = authorizeRole