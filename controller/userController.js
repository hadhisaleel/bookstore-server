const { request } = require('express');
const users = require('../models/userModel')
// jwt
const jwt = require('jsonwebtoken')

// regiter api request
exports.registerController = async (req, res) => {
    console.log("inside register controller");
    const { username, email, password } = req.body
    console.log(username, email, password);
    try {
        // /check mail in model

        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(409).json("Users Already exist !!! please login...")
        } else {
            const newUser = new users({
                username, email, password
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    } catch (error) {
        console.log(error);
        res.status(500).json(error)
    }

    // res.status(200).json("Request Recieved")


}
// login api 
exports.loginController = async (req, res) => {
    console.log("inside loginController");
    const { email, password } = req.body
    console.log(email, password);
    try {
        // /check mail in model

        const existingUser = await users.findOne({ email })
        if (existingUser) {
            if (password == existingUser.password) {
                // generate tocken
                const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.JWTSECRET)
                res.status(200).json({ user: existingUser, token })
            } else {
                res.status(401).json("incorrect email / password")
            }

        } else {

            res.status(404).json("Account doesnot exist!!")
        }
    } catch (error) {
        console.log(error);
        res.status(500).json(error)
    }

    // res.status(200).json("Request Recieved")


}
// google login
exports.googleLoginController = async (req, res) => {
    console.log("inside googleloginController");
    const { email, password, username, picture } = req.body
    console.log(email, password, username, picture);
    try {
        // /check mail in model

        const existingUser = await users.findOne({ email })
        if (existingUser) {
            // login
            // generate tocken
            const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.JWTSECRET)
            res.status(200).json({ user: existingUser, token })
        } else {
            // register
            const newUser = await users.create({
                username, email, password, picture
            })
            const token = jwt.sign({ userMail: newUser.email, role: newUser.role }, process.env.JWTSECRET)
            res.status(200).json({ user: newUser, token })

        }
    } catch (error) {
        console.log(error);
        res.status(500).json(error)
    }

    // res.status(200).json("Request Recieved")


}
// useredit profile
// admineditprofile
