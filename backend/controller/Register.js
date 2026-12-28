import bcrypt from "bcrypt"
import User from "../models/User.js";
export default async function Register(req,res){
    const salt  = 10;
    // bcrypt package link ye hashing ke liye use kerrra hu https://www.npmjs.com/package/bcrypt
    try {
        const {name,email,password} = req?.body;
        const hashedPass =await bcrypt.hash(password,salt);
           await User.insertOne({
            name:name,
            email:email,
            password:hashedPass
           });
        return res.status(201).json({mssg:"Registeration sucessfull"})
    } catch (error) {
        console.log(error)
        return res.status(500).json({mssg:"Failed to register"});
    }
}