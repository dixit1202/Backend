const mongoose= require("mongoose")

const userschema = new mongoose.Schema({
    name: String,
    email:{
        type: String,
        unique:[true, "with this email user already exists"],
    },
    password:String
})

const userModel = mongoose.model("users", userschema)

module.exports = userModel