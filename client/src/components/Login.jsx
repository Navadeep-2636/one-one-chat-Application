import {useState} from "react";
import axios from "axios";
import "./Login.css";

function Login({onLogin}){
    const [email,setEmail] =useState("");
    const [password,setPassword]=useState("");
    const handleLogin=async(e)=>
    {
        e.preventDefault();
        // console.log("email:",email);
        // console.log("password:",password);
        try{
            const result = await axios.post("http://localhost:5000/api/auth/login",{
            email,password
        });
        // console.log(result);
        localStorage.setItem("tocken",result.data.token);
        localStorage.setItem("user",JSON.stringify(result.data.user));
        onLogin(result.data.user);
        alert("login successful");
        }
        catch(err)
        {
            console.log(err);
            console.log("login failed")
        }
    }
    return (
        <div className="login-form">
            <h1>Whatsapp</h1>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
                <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
                <button type="submit">Login</button>
            </form>            
        </div>
    );
}
export default Login;