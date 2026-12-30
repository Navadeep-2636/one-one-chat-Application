import {useState} from "react";
import axios from "axios";
import "./Register.css";

function Register()
{
    const [name,setName] =useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const handleRegister=async (e)=>
    {
        e.preventDefault();
        try{
           const response=await axios.post("http://localhost:5000/api/auth/register",
                {
                    name,email,password
                }
            )
            console.log(response);
            alert("Registeration Successful");
        }
        catch(error){
            console.log("Registration failed",error);
        }
    }
    return(
        <div className="register-form">
            <h1>Whatsapp</h1>
            <h2>Registration Form</h2>
            <form onSubmit={handleRegister}>
                <input type="name" placeholder="name" value={name} onChange={(e)=>setName(e.target.value)}/>
                <input type="email" placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                <input type="password" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                <button type="submit">Register</button>
            </form>
        </div>
    );
}
export default Register;