const express=require("express");
const bcrypt= require("bcryptjs");
const jwt=require("jsonwebtoken")
const {User}=require("../models/User");
const router=express.Router();

router.post("/login",async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if(!user)
        {
            console.log("Invalid Username or password1");
            return res.status(400).json(
                {
                    message:"Invalid Email or password1"
                }
            )
        }
        const isCorrect=await bcrypt.compare(password,user.password);
        if(!isCorrect)
        {
            console.log("Invalid credentials");
            return res.status(400).json({
                message:"Incorrect id or password"
            });
        }
        const token=await jwt.sign({userId:user._id},process.env.SECRET,{expiresIn:"1d"});
        return res.status(200).json(
            {
                message:"Login Successfull",
                token:token,
                user:{
                    id:user._id,
                    name:user.name,
                    email:user.email
                }
            }
        )
    }
    catch(err)
    {
        console.log(err);
        return res.status(500).json(
            {
                message:"Server error"
            }
        )
    }
});
router.post("/register",async(req,res)=>{
    try{
        console.log("register called");
       const {name,email,password}=req.body;
       const existingUser=await User.findOne({email});
       if(existingUser)
       {
        return res.status(401).json({
            message:"User already exists"
        })
       }
       const hashPassword=await bcrypt.hash(password,10);
       const user=await User.create(
        {name,
        email,
        password:hashPassword}
       )
       return res.status(200).json(
        {
            message:"Sucessfully Created user",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        }
       );
    }
    catch(err)
    {
        console.log(err);
        return res.status(500).json({
            message:"Server error"
        })
    }
});

module.exports=router;