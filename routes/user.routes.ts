import express from "express"
import { 
    getUsers,
     createUser,
     getById,
     deletUser,
   updateUser,
    editsalaire
    } from "../controllers/user.controller"
import { auth } from "../middleware/auth"
const router=express.Router()
router.post('/user',auth, createUser)
router.get('/user',getUsers)
router.get('/user/:id',getById)
router.delete('/user/:id',deletUser)
router.put('/user/:id',updateUser)
router.patch('/user/:id',editsalaire)

export default router