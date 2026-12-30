import {useState} from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Chat from "./components/Chat";
import "./App.css";
// import { json } from "express";
function App(){
    const [showLogin,setShowLogin] = useState(true);
    const [LoggedInUser,setLoggedInUser] = useState(JSON.parse(localStorage.getItem("user")));

        const handleLog=(user)=>{
            setLoggedInUser(user);
        }
        const handleLogout=()=>{
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            setLoggedInUser(null);
        }
        if(LoggedInUser)
        {
            return <Chat onLogout={handleLogout}/>
        }
    return(
        <div className="auth-container">
            {
                (!showLogin)?<Register/>:<Login onLogin={handleLog}/>
            }
            {
                showLogin?(
                   <div className="auth-toggle">
                        create Account
                        <button onClick={()=>setShowLogin(false)}>
                            Register
                        </button>
                    </div> 
                ):(
                    
                    <div className="auth-toggle">
                        Already have an Account
                        <button onClick={()=>setShowLogin(true)}>
                            login
                        </button>
                    </div>
                )
            }
        </div>
    );
}
export default App;
// function App() {
//     const users = [
//         {
//             id: 1,
//             name: "Rahul"
//         },
//         {
//             id: 2,
//             name: "Priya"
//         },
//         {
//             id: 3,
//             name: "Sai"
//         }
//     ];
//     const messages= {
//         1: [
//             "Hey bro",
//             "How are you?"
//         ],

//         2: [
//             "Hi!",
//             "Are you coming tomorrow?"
//         ],

//         3: [
//             "Hello",
//             "See you later"
//         ]
//     };
//     const [selectedUser,setSelectedUser] = useState(null);
//     return (
//         <div className="app">

//             <div className="sidebar">
//                 <h2>Whatsapp</h2>

//                 <div className="search">
//                     Search
//                 </div>

//               {
//                 users.map(user=>(
//                   <div key={user.id} className="chat" onClick={()=>setSelectedUser(user)}>
//                     {user.name}
//                   </div>
//                 ))
//               }
//             </div>


//             <div className="chat-window">

//                 <div className="chat-header">
//                    {
//                     selectedUser?selectedUser.name:"select chat"
//                    }
//                 </div>

//                 <div className="messages">
//                    {
//                    selectedUser&&messages[selectedUser.id].map(
//                     (msg,index)=>(
//                       <div className="message" key={index}>{msg}</div>
//                     )
//                    )
//                    }
//                 </div>

//                 <div className="message-input">
//                     <input
//                         type="text"
//                         placeholder="Enter Message..."
//                     />

//                     <button>
//                         Send
//                     </button>
//                 </div>

//             </div>

//         </div>
//     );
// }

// export default App;  