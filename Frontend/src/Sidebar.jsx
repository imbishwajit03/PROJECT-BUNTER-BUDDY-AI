import React, { useEffect } from 'react'
import "./Sidebar.css";
import { useContext } from 'react';
import { MyContext } from './MyContext';
import { v1 as uuidv1 } from "uuid"
import logo from './Assets/BUNTERBUDDYLOGO.jpg'





const Sidebar = () => {
    const { allThreads, setAllThreads, currThreadId, setNewChat, setPrompt, setReply, setCurrThreadId, setPrevChat } = useContext(MyContext);

    const getAllThreads = async () => {

        try {
            const response = await fetch("http://localhost:8000/api/thread")
            const res = await response.json();
            const filteredData = res.map(thread => ({ threadId: thread.threadId, title: thread.title }))
            //console.log(filteredData);
            setAllThreads(filteredData)

        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        getAllThreads();
    }, [currThreadId])

    const createNewChat = () => {
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv1());
        setPrevChat([]);
    }

    const changeThread = async (newThreadId) => {
        setCurrThreadId(newThreadId);

        try {
            const response = await fetch(`http://localhost:8000/api/thread/${newThreadId}`)
            const res = await response.json();
            console.log(res);
            setPrevChat(res);
            setNewChat(false);
            setReply(null);

        } catch (err) {

        }
    }

    const deleteThread = async (threadId) => {
        try {
            const response = await fetch(`http://localhost:8000/api/thread/${threadId}`, { method: "DELETE" });
            const res = await response.json();

            setAllThreads(prev => prev.filter(thread => thread.threadId !== threadId));
            if (threadId === currThreadId) {
                createNewChat();
            }

        } catch (err) {
            console.log(err);

        }
    }

    return (
        <section className="sidebar">
            <button onClick={createNewChat}>
                <img src={logo} alt="logogpt" className='logo' />
                <span><i className="fa-solid fa-pen-to-square"></i></span>
            </button>

            <ul className='history'>
                {
                    allThreads?.map((thread, idx) => (
                        <li key={idx}
                            onClick={(e) => changeThread(thread.threadId)}
                            className={thread.threadId === currThreadId ? "highlighted" : " "}
                        >{thread.title}
                            <i className="fa-solid fa-trash"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    deleteThread(thread.threadId);
                                }}></i>
                        </li>

                    ))
                }
            </ul>

            <div className="sign">
                <p>By Bishwajit &hearts;</p>
            </div>
        </section>
    )
}

export default Sidebar;