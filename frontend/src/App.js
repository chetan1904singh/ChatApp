import './App.css';
import io from "socket.io-client";
import Chat from './Chat';
import { useState } from "react";


const socket = io.connect("http://localhost:3001");

function App() {
  const [username,setUsername]=useState("");
  const [room,setRoom]=useState("")
  const [showChats,setShowChats]=useState(false);
  const handleClick=(room,username)=>{
     if (username !== "" && room !== "") {
      socket.emit("join_room",{room,username});
      setShowChats(true);
     }
  }
  return (
    <div className="App">
      {
        !showChats ? (<div className='join-chats-container'>
        <input placeholder='Enter Name' onChange={(e)=>setUsername(e.target.value)}></input>
     <input placeholder='Room Id...' onChange={(e)=>setRoom(e.target.value)}></input>
      <button onClick={()=>{handleClick(room,username)}}>Join Room</button>
        </div>) 
      :
     (<Chat socket={socket} username={username} room={room} />)
      }
    </div>
  );
}

export default App;
