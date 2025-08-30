import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import genToken from "../utils/token.js";
import { max } from "moment";

export const signUp = async (req , res) => {
    try{
        const {fullname, email, password, mobile, role} = req.body;
        // check if user already exists
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({message:"User already exists"});
        }
        if(password.length < 6){
            return res.status(400).json({message:"Password must be at least 6 characters"});
        }
        if(mobile.length < 10){
            return res.status(400).json({message:"Mobile number must be at least 10 digits"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        // create new user
        user = await User.create({
            fullName,
            email,
            passsword:hashedPassword,
            mobile,
            role
        });

        const token = await genToken(user._id)
        res.cookie("token", token,{
            secure : false,
            sameSite : "strict",
            maxAge : 7*24*60*60*1000,
            httpOnly : true
        })

        return res.status(201).json(user);

    } catch(error){
        return res.status(500).json(`sign up error ${error}`)

    }
}

export const signIn = async (req , res) => {
    try{
        const {email, password} = req.body;
        // check if user already exists
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"User does not exist."});
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid password"});
        }

        const token = await genToken(user._id)
        res.cookie("token", token,{
            secure : false,
            sameSite : "strict",
            maxAge : 7*24*60*60*1000,
            httpOnly : true
        })

        return res.status(200).json(user);

    } catch(error){
        return res.status(500).json(`sign In error ${error}`)

    }
}

export const signOut =  async (req,res) => {
    try{
        res.clearCookie("token");
        return res.status(200).json({message:"Lougout out successful"});
    }
    catch(error){
        return res.status(500).json(`Lougout error ${error}`)
    }
}