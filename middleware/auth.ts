import { Request,Response,NextFunction } from "express";

export const auth=(req:Request,res:Response)=>{
    try {
        const {id,role}=req.body
        if (role!="admin") {
            return res.status(401).json({error:"inautorized"})
        }
        req.auth={
id,
role
        }
        next()
    } catch (error) {
        return res.status(400).json({error:"auth erreur"})
    }
}