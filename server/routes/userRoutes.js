const {User}=require("../models/User");
const mongoose=require("mongoose");
const express=require("express");
// const app=express();
const router=express.Router();

router.get("/all",async (req,res)=>{
    try{
        const users=await User.find().select("-password");
        if(!users)
        {
            return res.status(400).json({
                message:"No Users Found"
            })
        }
        return res.status(200).json(users);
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