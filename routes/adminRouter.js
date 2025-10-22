const express= require('express')

const adminRouter= express.Router()

const {adminSignup,adminLogin}= require("../controllers/adminController")

adminRouter.post("/signup",adminSignup)
adminRouter.post("/login",adminLogin)

module.exports= adminRouter
