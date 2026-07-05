import mongoose from "mongoose";
import { Iuser } from "../types";

const userSchema = new mongoose.Schema({
    nom:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true
        
    },
    country:{
        type:String,
        
        
    },
    salaire:{
        type:Number,
        required:true,
        
    },
    password:{
        type:String,
        required:true
    },
    // creationDate:{
    //     type:Date,
    //     default:new Date()
    // }
},
{timestamps:true}
)

const User = mongoose.model<Iuser>("User", userSchema);

export default User;