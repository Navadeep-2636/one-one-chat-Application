import { useState, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import "./Chat.css";

function Chat({ onLogout }) {

    // Logged-in user
    const currentUser = JSON.parse(
        localStorage.getItem("user")
    );

    const token = localStorage.getItem("token");

    const currentUserId = currentUser._id || currentUser.id;


    // States

    const [users, setUsers] = useState([]);

    const [selectedUser, setSelectedUser] = useState(null);

    const [messages, setMessages] = useState([]);

    const [message, setMessage] = useState("");

    const [socket, setSocket] = useState(null);


    // Connect Socket.IO

    useEffect(() => {

        const newSocket = io("http://localhost:5000");

        setSocket(newSocket);

        return () => {
            newSocket.disconnect();
        };

    }, []);


    // Tell server that user is online

    useEffect(() => {

        if (socket) {

            socket.emit(
                "userOnline",
                currentUserId
            );

        }

    }, [socket]);


    // Receive realtime messages

    useEffect(() => {

        if (!socket) {
            return;
        }

        socket.on("receiveMessage", (newMessage) => {

            // Check whether message belongs
            // to the currently opened chat

            if (
                String(newMessage.sender) ===
                String(selectedUser?._id)
                &&
                String(newMessage.receiver) ===
                String(currentUserId)
            ) {

                setMessages(prevMessages => [
                    ...prevMessages,
                    newMessage
                ]);

            }

        });


        return () => {
            socket.off("receiveMessage");
        };

    }, [socket, selectedUser]);


    // Get all users

    useEffect(() => {

        const getUsers = async () => {

            try {

                const response = await axios.get(
                    "http://localhost:5000/api/users/all"
                );

                // Don't show myself in the list

                const otherUsers = response.data.filter(
                    user =>
                        String(user._id) !==
                        String(currentUserId)
                );

                setUsers(otherUsers);

            } catch (error) {

                console.log(error);

            }

        };

        getUsers();

    }, []);


    // Get messages when user is selected

    useEffect(() => {

        if (!selectedUser) {
            return;
        }


        const getMessages = async () => {

            try {

                const response = await axios.get(
                    `http://localhost:5000/api/messages/${selectedUser._id}?currUserId=${currentUserId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setMessages(response.data);

            } catch (error) {

                console.log(error);

            }

        };

        getMessages();

    }, [selectedUser]);


    // Send message

    const sendMessage = async () => {

        if (!message.trim()) {
            return;
        }

        if (!selectedUser) {
            return;
        }


        try {

            const response = await axios.post(
                "http://localhost:5000/api/messages",
                {
                    sender: currentUserId,
                    receiver: selectedUser._id,
                    text: message
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            // Show message immediately

            setMessages(prevMessages => [
                ...prevMessages,
                response.data
            ]);


            // Send realtime message

            socket.emit(
                "sendMessage",
                response.data
            );


            // Clear input

            setMessage("");

        } catch (error) {

            console.log(error);

        }

    };


    return (

        <div className="app">


            {/* Sidebar */}

            <div className="sidebar">

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}
                >

                    <h2>Whatsapp</h2>

                    <button onClick={onLogout}>
                        Logout
                    </button>

                </div>


                <div className="search">
                    Search
                </div>


                {
                    users.map(user => (

                        <div
                            key={user._id}
                            className="chat"
                            onClick={() =>
                                setSelectedUser(user)
                            }
                        >

                            {user.name}

                        </div>

                    ))
                }

            </div>


            {/* Chat Window */}

            <div className="chat-window">


                {/* Header */}

                <div className="chat-header">

                    {
                        selectedUser
                            ? selectedUser.name
                            : "Select chat"
                    }

                </div>


                {/* Messages */}

                <div className="messages">

                    {
                        messages.map((msg, index) => {

                            const isSender =
                                String(msg.sender) ===
                                String(currentUserId);


                            return (

                                <div
                                    key={msg._id || index}
                                    className={
                                        isSender
                                            ? "message sent"
                                            : "message received"
                                    }
                                >

                                    {msg.text}

                                </div>

                            );

                        })
                    }

                </div>


                {/* Input */}

                <div className="message-input">

                    <input
                        type="text"
                        placeholder="Enter Message..."
                        value={message}
                        onChange={(e) =>
                            setMessage(e.target.value)
                        }
                    />


                    <button onClick={sendMessage}>
                        Send
                    </button>

                </div>


            </div>

        </div>

    );

}

export default Chat;    