const express =require("express")
const userModel=require("../models/user.model")
const jwt = require("jsonwebtoken")


const authRouter =express.Router()



authRouter.post("/register", async(req, res)=>{
    const{email, password,name} =req.body

    const isUserAlreadyExist= await userModel.findOne({email})

    if(isUserAlreadyExist){
        return res.status(400).json({
            message: "Already exist"
        })
    }

    const user =await userModel.create({
        email, password, name
    })

    const token = jwt.sign({
        id: user._id
    },
    process.env.JWT_SECRET)

    res.cookie("jwt_tokeen", token)

    res.status(201).json({
        message: "user is registered successfully",
        user,
        token
    })
})


module.exports=authRouter