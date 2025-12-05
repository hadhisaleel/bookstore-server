// import express
 const express = require('express')
 const userConroller = require('../controller/userController')
//  create Router object
 const router = new express.Router()

//  define path for client api request
// register
router.post('/register',userConroller.registerController)


module.exports = router