import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:[true,"user name is required"],
        unique:[true,"user name is unique"],
    },
     email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"email unique"],
    },
     password:{
        type:String,
        required:[true,"password is required"]
    }
})

const userModel = mongoose.model("users",userSchema)
export default userModel