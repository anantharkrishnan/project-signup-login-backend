const express= require("express")

const userRouter= express.Router()
const {signUp,login}= require("../controllers/userController")

userRouter.post("/signup",signUp)
userRouter.post("/login",login)



module.exports=userRouter