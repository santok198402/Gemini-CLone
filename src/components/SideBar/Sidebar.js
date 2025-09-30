
import './sidebar.css'
import React, { useState } from 'react'
const Sidebar = () => {

    const [extended, setExtended] = useState(false);

    return (
        <div className="sidebar">
            <div className="top-menu">
                <div className="menu-bar">
                    <i className="fa-solid fa-bars" onClick={()=>{setExtended(prev=>!prev)}}></i>
                </div>
                <div className="new-chat " onClick={()=>{setExtended(prev=>!prev)}}>
                    <i className="fa-solid fa-plus" ></i>
                    {extended ? <p>New Chat</p> : null}

                </div>
                {extended ?
                    <div className="recent" >
                        <p>Recent</p>
                        <div className="recent-entry hover-effect">
                            <i className="fa-regular fa-message"></i>
                            <p>What is react?</p>
                        </div>
                    </div>
                    : null}
            </div>
            <div className="bottom-menu">
                <div className="help bottom hover-effect">
                    <i className="fa-solid fa-question"></i>
                    {extended ?
                        <p>Help</p>
                        : null}
                </div>
                <div className="activity bottom hover-effect">
                    <i className="fa-solid fa-clock-rotate-left"></i>
                    {extended ?
                        <p>Activity</p>
                        : null}
                </div>
                <div className="settings bottom hover-effect">
                    <i className="fa-solid fa-gear"></i>
                    {extended ?
                        <p>Settings</p>
                        : null}
                </div>
            </div>

        </div>
    )
}

export default Sidebar
