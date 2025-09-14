const express = require("express")

const verifyToken =  require('../middleware/authMiddleware')
const authorizeRole =  require('../middleware/roleMiddleware')

const router = express.Router()

//only Access for Admin
router.get('/admin',verifyToken,authorizeRole("admin"),(req,res)=>{
    res.json({message:"Welcome Admin"})
})

//Access for Manager and Admin
router.get('/manager',verifyToken,authorizeRole("admin,manager"),(req,res)=>{
    res.json({message:"Welcome Manager"})
})

//Access for all the roles
router.get('/user',verifyToken,authorizeRole("admin,manager,user"),(req,res)=>{
    res.json({message:"Welcome Admin"})
})

module.exports = router;