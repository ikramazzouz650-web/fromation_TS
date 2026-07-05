import express from "express"
import { Request ,Response } from "express"
import dotenv from "dotenv"
import userRouter from "./routes/user.routes";
import connectDB from "./config/configdb";

let name:string="ikram"
let age:number=20
let isAdmin:boolean=true

let users:string[]=["ikram","salima"]

let user:{name:string,age:number}={name:"ikram",age:23}

function add (a:number,b:number){return a+b}

interface Iuser{
    name:string
    age:number
}
let newUser={
    name:"ikram",
    age:32
}
dotenv.config();
const app=express()
app.use(express.json());
const port = 5000;
const start = async () => {
  try {
    
        
   
    await connectDB(process.env.MONGODB!);
    app.listen(port, () => {
      console.log("serveur is conected on", port);
    }) 
  } catch (error) {
    console.log("err", (error as Error).message);
  }
};
start();


app.get('/',(req:Request,res:Response)=>{
    res.send("hello server")
})