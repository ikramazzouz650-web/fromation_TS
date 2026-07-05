import { Document } from "mongoose";
export interface Iuser extends Document{
    nom:string
    email:string
    country?:string
    salaire:number
    password:string
}