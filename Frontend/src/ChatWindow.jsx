import "./ChatWindow.css"
import Chat from "./Chat";
import { MyContext } from "./MyContext";
import { useContext, useState, useEffect } from "react";
import { HashLoader } from "react-spinners";


const ChatWindow = () => {
    const { prompt, setPrompt, reply, setReply, currThreadId, prevChat, setPrevChat, setNewChat } = useContext(MyContext);
    const [loading, setLoading] = useState(false)

    const getReply = async () => {
        if (!prompt?.trim()) return;
        setLoading(true)
        setNewChat(false);

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: prompt,
                threadId: currThreadId
            })
        };

        try {
            const response = await fetch("http://localhost:8000/api/chat", options);
            const res = await response.json()
            console.log(res);
            setReply(res.reply)

        } catch (error) {
            console.log(error);

        }
        setLoading(false)
    }

    //Append new chat to previous chat
    useEffect(() => {
        if (prompt && reply) {
            setPrevChat(prevChats => [
                ...prevChats,
                {
                    role: "user",
                    content: prompt
                },
                {
                    role: "assistant",
                    content: reply
                }
            ])
        }
        setPrompt("");
    }, [reply])

    return (
        <div className="chatWindow">
            <div className="navbar">
                <span>Bunter-Buddy<i className="fa-solid fa-chevron-down"></i></span>
                <div className="userIconDiv">
                    <span><i className="fa-solid fa-user"></i></span>
                </div>
            </div>
            <Chat></Chat>

            <HashLoader color="#fff" loading={loading}></HashLoader>

            <div className="chatInput">
                <div className="inputBox">
                    <input placeholder="Ask Anything"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' ? getReply() : ''}
                        type="text" />
                    <div onClick={getReply} id="submit"><i className="fa-solid fa-paper-plane"></i></div>
                </div>
                <p className="info">Bunter Buddy can make mistake. cheack important info. See cookie preference</p>
            </div>
        </div>
    )
}
export default ChatWindow;