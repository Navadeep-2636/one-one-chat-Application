const express=require("express");
const {Message} = require("../models/Message");

const router = express.Router();

router.post("/",async(req,res)=>{
    try{
        const {sender,receiver,text} = req.body;
        const message=await Message.create({
            sender,receiver,text
        });
        return res.status(200).json(message);
    }
    catch(err)
    {
        console.log(err);
        return res.status(500).json({
            message:"Server Error"
        })
    }
});

router.get("/:userId", async (req,res)=>{
    try{
        const {userId}=req.params;
        const {currUserId}=req.query;
        const messages=await Message.find({
            $or:[
                {
                    sender:userId,
                    receiver:currUserId
                },
                {
                     sender:currUserId,
                    receiver:userId
                }
            ]
        }).sort({createdAt:1});
        return res.json(messages);
    }
    catch(err)
    {
        console.log(err);
        return res.status(500).json(
            {
                message:"Server error"
            }
        );
    }
})
module.exports=router;