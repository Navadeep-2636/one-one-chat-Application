const express= require("express");
const mongoose= require("mongoose");
const cors=require("cors");
const http=require("http");
require("dotenv").config();
const {Server} = require("socket.io");
const authRoutes=require("./routes/authRoutes");
const userRoutes=require("./routes/userRoutes");
const messageRoutes=require("./routes/messageRoutes");

const app=express();

app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("Mongo server is connected...."))
.catch((error)=>
    {
        console.log("Mongo connection failed...");
        console.log(error);
    });

app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);
app.use("/api/messages",messageRoutes);

const server=http.createServer(app);

const io = new Server(server,{
    cors:{
        origin:"http://localhost:5173",
        methods:["GET","POST"]
    }
})

// io.on("connection",(socket)=>{
//     console.log("socket id",socket.id);
//     socket.on("disconnect",()=>{
//         console.log("User disconnected:",socket.id);
//     });
// })
const onlineUsers={};
 io.on("connection",(socket)=>{
    console.log("socket id is:",socket.id);
    socket.on("userOnline",(userId)=>{
        onlineUsers[userId]=socket.id;
        console.log("online Users:",onlineUsers);
    })
    socket.on("sendMessage",(message)=>{
        const receiverId=onlineUsers[message.receiver];
        if(receiverId)
        {
            io.to(receiverId).emit("receiveMessage",message);
        }
    });
    socket.on("disconnect",()=>{
        for(userId in onlineUsers)
        {
            if(onlineUsers[userId] === socket.id)
            {
                delete onlineUsers[userId];
                break;
            }
        }
        console.log("DIsconnected socket id",socket.id);
    })
 })
    
app.get("/",(req,res)=>res.send("Whats app is running ......"));
// app.get("/",(req,res)=>res.send("Server is running...."));

server.listen(process.env.PORT,()=>{console.log("Server is running on the port")});