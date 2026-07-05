import User  from "../models/user.model";
import bcrypt from "bcrypt"
import { Request,Response } from "express";
export const createUser =async (req:Request,res:Response)=>{
try {
    //recuperer les information dans body
    const {nom,email,country,salaire,password,confirmPassword}=req.body
    // verification des information
    if (!nom || !email || salaire===undefined || salaire===null || !password || !confirmPassword) {
        return res.status(400).json({error:"Veuillez remplir toutes les champs"})
    }
    if (typeof(salaire)!=="number"   || salaire<0) {
        return res.status(400).json({error:"le salaire doit etre un nombre positif"})
    }
   // creation des information
   if (password!==confirmPassword) {
    return res.status(400).json({error:"le mot de passe et confirmation de mot de passe sont differents"})
   }
   const hashedPassword=await bcrypt.hash(password,10)
  const user= await User.create({
    nom,
    email,
    country:country,
    salaire,
    password:hashedPassword,
    
   })
   return res.status(201).json({message:"user created succesfully",user})
} catch (error:any) {
    return res.status(500).json({error:error.message})
}
}
export const getUsers=async (req:Request,res:Response) => {
    try {
        const {nom}=req.query
        const page=Number(req.query.page) || 1
        const limit=Number(req.query.limit) || 10
         let filters:{nom?:any}={}
        if (nom) {
           filters.nom={$regex: nom, $options: "i"}

        }
        const users=await User.find(filters).skip((page-1)*limit).limit(limit).select("nom email country")
        const total=await User.countDocuments(filters)
        const totalPages= Math.ceil(total/limit)
        return res.status(200).json({page:page,totalPages: totalPages,total:total,users:users})
    } catch (error:any) {
         return res.status(500).json({error:error.message})
}
    }
    
export const getById=async (req:Request,res:Response) => {
    try {
          const {id}=req.params
          if (!id) {
           return res.status(400).json({error:"id is required"}) 
          }
          const user=await User.findById(id).select("-password ")
          if (!user) {
            return res.status(404).json({error:"user not found"})
          }
          res.status(200).json({user:user})
    } catch (error:any) {
         return res.status(500).json({error:error.message})
    }
}
export const deletUser=async (req:Request,res:Response) => {
    try {
       const {id}=req.params
          if (!id) {
           return res.status(400).json({error:"id is required"}) 
          }
          const user=await User.findByIdAndDelete(id) 
           if (!user) {
            return res.status(404).json({error:"user not found"})
          }
          res.status(201).json({message:`user with id ${user.id} is delete succesfuly`,user:user})
    } catch (error:any) {
         return res.status(500).json({error:error.message})
    }
}


export const updateUser=async (req:Request,res:Response) => {
    try {
        const {id}=req.params
        const {nom,email,country,password,newPassword,confirmPassword}=req.body
          if (!id) {
           return res.status(400).json({error:"id is required"}) 
          }
          const user=await User.findById(id) 
           if (!user) {
            return res.status(404).json({error:"user not found"})
          }

            if (!password) {
             return res.status(400).json({error:"password is required"}) 
          }
          const isMatch= await bcrypt.compare(password,user.password)
             if (!isMatch) {
                 return res.status(400).json({error:"votre mot de passe est incorrecte"}) 
             }
          if (nom) {
            user.nom=nom
          }
            if (email) {
            user.email=email
          }
            if (country) {
                user.country=country
            
          }
          if (newPassword) {
            if (!confirmPassword || newPassword!==confirmPassword) {
                return res.status(400).json({error:"erreur in confirm password"}) 
            }
            const hashedPassword=await bcrypt.hash(newPassword,10)
            user.password=hashedPassword
          }
          await user.save()

          //const newUser=await User.findById(user._id).select(-password)
          const {password :userPassword,...newUser}=user
        return res.status(201).json({message:"user updated succesfully",user:newUser})
  


    } catch (error:any) {
           return res.status(500).json({error:error.message})
    }
    
}
 export const editsalaire=async (req:Request,res:Response)=> {
    try{
     const {id}=req.params
     if (!id) {
           return res.status(400).json({error:"id is required"}) 
          }
          const user=await User.findById(id) 
           if (!user) {
            return res.status(404).json({error:"user not found"})
          }

     const{salaire}=req.body
    if (salaire===null||salaire===undefined) {
        return res.status(400).json({error:"salaire is require"})
     }
    if (typeof salaire!=='number' || salaire<0) {
         return res.status(400).json({error:"invalid salaire"})
     }
     user.salaire=salaire
     await user.save()
 return res.status(201).json({message:"user updated succesfully",user:user})
  

    }

catch (error:any) {
           return res.status(500).json({error:error.message})
    }
    
}