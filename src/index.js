const express = require('express')
const dotenv =  require('dotenv').config()
const dbConnect = require('./config/dbConnect')
const authRoutes = require('./routes/authRoute')
const userRoute = require('./routes/userRoute')

dbConnect()

const PORT = process.env.PORT || 5000
const app = express()
app.use(express.json())

app.use('/api/auth',authRoutes)
app.use('/api/user',userRoute)



app.listen(PORT,(req,res)=>{console.log("how are you",PORT)})