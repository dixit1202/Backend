const express = require("express")
const userModel = require("../models/users.model")
const jwt = require ("jsonwebtoken")


const authRouter = express.Router()

authRouter.post("/register",async (req, res)=>{
    const{ email , password, name } = req.body

    const isUserAlreadyExists = await userModel.findOne({email})

    if(isUserAlreadyExists){
        return res.status(400).json({
           message :" User is already exist"
        })
        
    }

    const user = await userModel.create({
        email,password, name
    })

    const token = jwt.sign(
        {
            id: user._id
        },
        process.env.JWT_SECRET

    )

    res.cookie("jwt_token", token)

    res.status(201).json({
        message:"user registered successfully",
        user,
        token
    })
})



module.exports= authRouter