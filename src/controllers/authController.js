const User = require('../models/userModel') 
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const register = async (req, res) => {
    try {
        const { userName, password, role } = req.body
        
        // Add input validation
        if (!userName || !password) {
            return res.status(400).json({ message: 'Username and password are required' })
        }
        
        // Check if user already exists
        const existingUser = await User.findOne({ userName })
        if (existingUser) {
            return res.status(409).json({ message: 'User already exists' })
        }
        
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new User({ userName, password: hashedPassword, role })
        await newUser.save()
        res.status(201).json({ message: `User registered with userName ${userName}` })
    } catch (err) {
        res.status(500).json({ message: `Something went wrong: ${err.message}` })
    }
}

const login = async (req, res) => {
    try {
        const { userName, password } = req.body
        
        // Add input validation
        if (!userName || !password) {
            return res.status(400).json({ message: 'Username and password are required' })
        }
        
        const foundUser = await User.findOne({ userName })
        if (!foundUser) {
            return res.status(404).json({ message: `User not found with username: ${userName}` })
        }

        const isMatch = await bcrypt.compare(password, foundUser.password)
        if (!isMatch) {
            return res.status(400).json({ message: "Incorrect password" })
        }

        const token = jwt.sign(
            { id: foundUser._id, role: foundUser.role, name:foundUser.userName }, 
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        )
        
        res.status(200).json({ 
            token,
            user: {
                id: foundUser._id,
                userName: foundUser.userName,
                role: foundUser.role
            }
        })
    } catch (error) {
        res.status(500).json({ message: `Something went wrong: ${error.message}` })
    }
}

module.exports = {
    register,
    login
}