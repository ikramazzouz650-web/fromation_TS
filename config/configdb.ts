import mongoose  from "mongoose";
const  connectDB=async(uri:string)=>{
    try {
       await mongoose.connect(uri)
       console.log("acces")
    } catch (error) {
       
       throw error
    }

}
export default connectDB